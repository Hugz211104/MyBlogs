interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run<T = Record<string, unknown>>(): Promise<{ success: boolean; meta?: { last_row_id?: number } }>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]>;
}

export interface Env {
  ASSETS: {
    fetch(request: Request | string): Promise<Response>;
  };
  DB: D1Database;
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
  SESSION_SECRET?: string;
  ADMIN_DISCORD_IDS?: string;
}

interface SessionUser {
  id: string;
  username: string;
  globalName: string;
  avatar: string;
  exp: number;
}

const SESSION_COOKIE = 'myblogs_session';
const OAUTH_STATE_COOKIE = 'myblogs_oauth_state';
const SESSION_TTL_SEC = 60 * 60 * 24 * 14; // 14 days

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...headers,
    },
  });
}

function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

function b64UrlEncode(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64UrlDecode(str: string): Uint8Array<ArrayBuffer> {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function signValue(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return `${payload}.${b64UrlEncode(new Uint8Array(sig))}`;
}

async function verifyValue(token: string, secret: string): Promise<string | null> {
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const ok = await crypto.subtle.verify(
    'HMAC',
    key,
    b64UrlDecode(sig),
    new TextEncoder().encode(payload)
  );
  return ok ? payload : null;
}

function isAdminUser(userId: string, env: Env): boolean {
  const raw = env.ADMIN_DISCORD_IDS || '';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .includes(userId);
}

async function getSessionUser(request: Request, env: Env): Promise<SessionUser | null> {
  if (!env.SESSION_SECRET) return null;
  const cookies = parseCookies(request.headers.get('cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;
  const payload = await verifyValue(token, env.SESSION_SECRET);
  if (!payload) return null;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(b64UrlDecode(payload))) as SessionUser;
    if (!parsed?.id || !parsed?.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function buildCookie(name: string, value: string, maxAge: number, url: URL): string {
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${secure}`;
}

function safeReturnTo(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) return '/builds/community';
  return raw;
}

function discordAvatarUrl(userId: string, avatarHash: string | null): string {
  if (avatarHash) {
    return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.png?size=64`;
  }
  const idx = Number((BigInt(userId || '0') >> 22n) % 6n);
  return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
}

function makeSlug(title: string, id: string): string {
  const base =
    title
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'build';
  return `${base}-${id.slice(-6)}`;
}

let tipsTableReady = false;
async function ensureTipsTable(db: D1Database) {
  if (tipsTableReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS user_tips (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'Mẹo chung',
        summary TEXT NOT NULL DEFAULT '',
        body TEXT NOT NULL DEFAULT '',
        owner_id TEXT NOT NULL,
        owner_name TEXT NOT NULL,
        owner_avatar TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )`
    ),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_user_tips_created ON user_tips (created_at DESC)'),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_user_tips_owner ON user_tips (owner_id)'),
  ]);
  tipsTableReady = true;
}

async function handleApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // --- Auth: Current User ---
  if (path === '/api/auth/me' && method === 'GET') {
    const user = await getSessionUser(request, env);
    const configured = Boolean(env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET && env.SESSION_SECRET);
    if (!user) return json({ user: null, discordConfigured: configured });
    return json({
      discordConfigured: configured,
      user: {
        id: user.id,
        username: user.username,
        globalName: user.globalName,
        avatar: user.avatar,
        isAdmin: isAdminUser(user.id, env),
      },
    });
  }

  // --- Auth: Start Discord OAuth2 ---
  if (path === '/api/auth/discord' && method === 'GET') {
    if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.SESSION_SECRET) {
      return json(
        { error: 'Discord OAuth chưa được cấu hình (thiếu DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET / SESSION_SECRET).' },
        503
      );
    }
    const returnTo = safeReturnTo(url.searchParams.get('returnTo'));
    const nonce = crypto.randomUUID();
    const stateObj = { nonce, returnTo };
    const statePayload = b64UrlEncode(new TextEncoder().encode(JSON.stringify(stateObj)));
    const signedState = await signValue(statePayload, env.SESSION_SECRET);

    const redirectUri = `${url.origin}/api/auth/discord/callback`;
    const authUrl = new URL('https://discord.com/api/oauth2/authorize');
    authUrl.searchParams.set('client_id', env.DISCORD_CLIENT_ID);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', 'identify');
    authUrl.searchParams.set('state', signedState);

    return new Response(null, {
      status: 302,
      headers: {
        location: authUrl.toString(),
        'set-cookie': buildCookie(OAUTH_STATE_COOKIE, nonce, 600, url),
      },
    });
  }

  // --- Auth: Discord OAuth2 Callback ---
  if (path === '/api/auth/discord/callback' && method === 'GET') {
    if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.SESSION_SECRET) {
      return new Response('Discord OAuth chưa được cấu hình.', { status: 503 });
    }
    const code = url.searchParams.get('code');
    const stateParam = url.searchParams.get('state');
    const cookies = parseCookies(request.headers.get('cookie'));
    const expectedNonce = cookies[OAUTH_STATE_COOKIE];

    if (!code || !stateParam || !expectedNonce) {
      return new Response('Thiếu tham số xác thực Discord.', { status: 400 });
    }
    const verifiedPayload = await verifyValue(stateParam, env.SESSION_SECRET);
    if (!verifiedPayload) {
      return new Response('State xác thực không hợp lệ.', { status: 400 });
    }
    let stateData: { nonce: string; returnTo: string };
    try {
      stateData = JSON.parse(new TextDecoder().decode(b64UrlDecode(verifiedPayload)));
    } catch {
      return new Response('State bị lỗi.', { status: 400 });
    }
    if (stateData.nonce !== expectedNonce) {
      return new Response('CSRF state không khớp.', { status: 403 });
    }

    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: env.DISCORD_CLIENT_ID,
        client_secret: env.DISCORD_CLIENT_SECRET,
        grant_type: 'authorization_code',
        code,
        redirect_uri: `${url.origin}/api/auth/discord/callback`,
      }),
    });
    if (!tokenRes.ok) {
      return new Response('Không thể đổi token từ Discord.', { status: 502 });
    }
    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      return new Response('Không nhận được access_token từ Discord.', { status: 502 });
    }

    const meRes = await fetch('https://discord.com/api/users/@me', {
      headers: { authorization: `Bearer ${tokenJson.access_token}` },
    });
    if (!meRes.ok) {
      return new Response('Không lấy được thông tin người dùng Discord.', { status: 502 });
    }
    const me = (await meRes.json()) as {
      id: string;
      username: string;
      global_name?: string | null;
      avatar?: string | null;
    };

    const avatar = discordAvatarUrl(me.id, me.avatar ?? null);
    const displayName = me.global_name || me.username;
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO users (id, username, global_name, avatar, updated_at)
       VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT(id) DO UPDATE SET username=?2, global_name=?3, avatar=?4, updated_at=?5`
    )
      .bind(me.id, me.username, displayName, avatar, nowIso)
      .run();

    const sessionUser: SessionUser = {
      id: me.id,
      username: me.username,
      globalName: displayName,
      avatar,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
    };
    const sessionPayload = b64UrlEncode(new TextEncoder().encode(JSON.stringify(sessionUser)));
    const signedSession = await signValue(sessionPayload, env.SESSION_SECRET);

    const headers = new Headers();
    headers.set('location', safeReturnTo(stateData.returnTo));
    headers.append('set-cookie', buildCookie(SESSION_COOKIE, signedSession, SESSION_TTL_SEC, url));
    headers.append('set-cookie', buildCookie(OAUTH_STATE_COOKIE, '', 0, url));
    return new Response(null, { status: 302, headers });
  }

  // --- Auth: Logout ---
  if (path === '/api/auth/logout' && method === 'POST') {
    return json(
      { ok: true },
      200,
      { 'set-cookie': buildCookie(SESSION_COOKIE, '', 0, url) }
    );
  }

  // --- Comments: List ---
  if (path === '/api/comments' && method === 'GET') {
    const buildId = (url.searchParams.get('buildId') || '').trim();
    if (!buildId) return json({ error: 'Thiếu buildId' }, 400);
    const { results } = await env.DB.prepare(
      `SELECT id, build_id, user_id, username, avatar, body, created_at
       FROM comments
       WHERE build_id = ?1
       ORDER BY created_at DESC
       LIMIT 100`
    )
      .bind(buildId)
      .all();
    return json({ comments: results || [] });
  }

  // --- Comments: Create ---
  if (path === '/api/comments' && method === 'POST') {
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Bạn cần đăng nhập bằng Discord để bình luận.' }, 401);

    let payload: { buildId?: string; body?: string };
    try {
      payload = await request.json();
    } catch {
      return json({ error: 'Dữ liệu không hợp lệ.' }, 400);
    }

    const buildId = String(payload.buildId || '').trim().slice(0, 120);
    const body = String(payload.body || '').trim();
    if (!buildId || body.length < 1 || body.length > 1000) {
      return json({ error: 'Nội dung bình luận phải từ 1 đến 1000 ký tự.' }, 400);
    }

    const nowIso = new Date().toISOString();
    const res = await env.DB.prepare(
      `INSERT INTO comments (build_id, user_id, username, avatar, body, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`
    )
      .bind(buildId, user.id, user.globalName || user.username, user.avatar, body, nowIso)
      .run();

    return json(
      {
        comment: {
          id: res.meta?.last_row_id ?? Date.now(),
          build_id: buildId,
          user_id: user.id,
          username: user.globalName || user.username,
          avatar: user.avatar,
          body,
          created_at: nowIso,
        },
      },
      201
    );
  }

  // --- Comments: Delete ---
  if (path === '/api/comments' && method === 'DELETE') {
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Chưa đăng nhập.' }, 401);
    const id = Number(url.searchParams.get('id'));
    if (!Number.isFinite(id) || id <= 0) return json({ error: 'ID bình luận không hợp lệ.' }, 400);

    const existing = await env.DB.prepare('SELECT user_id FROM comments WHERE id = ?1')
      .bind(id)
      .first<{ user_id: string }>();
    if (!existing) return json({ error: 'Không tìm thấy bình luận.' }, 404);
    if (existing.user_id !== user.id && !isAdminUser(user.id, env)) {
      return json({ error: 'Bạn không có quyền xóa bình luận này.' }, 403);
    }

    await env.DB.prepare('DELETE FROM comments WHERE id = ?1').bind(id).run();
    return json({ ok: true });
  }

  // --- User Builds: List ---
  if (path === '/api/builds' && method === 'GET') {
    const { results } = await env.DB.prepare(
      `SELECT id, slug, title, summary, difficulty, roles_json, best_for_json,
              weapons_json, weapon_set_json, armor_set_json, inner_ways_json,
              mystic_arts_json, owner_id, owner_name, owner_avatar, created_at, updated_at
       FROM user_builds
       ORDER BY created_at DESC
       LIMIT 200`
    ).all();
    return json({ builds: results || [] });
  }

  // --- User Builds: Get Single ---
  if (path === '/api/builds/item' && method === 'GET') {
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'Thiếu id build.' }, 400);
    const row = await env.DB.prepare('SELECT * FROM user_builds WHERE id = ?1 OR slug = ?1')
      .bind(id)
      .first();
    if (!row) return json({ error: 'Không tìm thấy bộ build.' }, 404);
    return json({ build: row });
  }

  // --- User Builds: Create ---
  if (path === '/api/builds' && method === 'POST') {
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Bạn cần đăng nhập bằng Discord để tạo và đăng build.' }, 401);

    let data: Record<string, unknown>;
    try {
      data = await request.json();
    } catch {
      return json({ error: 'JSON không hợp lệ.' }, 400);
    }

    const title = String(data.title || '').trim().slice(0, 120);
    if (title.length < 2) return json({ error: 'Tên build phải có ít nhất 2 ký tự.' }, 400);

    const id = `u${crypto.randomUUID().replace(/-/g, '').slice(0, 10)}`;
    const slug = makeSlug(title, id);
    const summary = String(data.summary || '').trim().slice(0, 300);
    const description = String(data.description || '').trim().slice(0, 12000);
    const difficulty = String(data.difficulty || 'Trung bình').slice(0, 40);
    const roles = Array.isArray(data.roles) ? data.roles.slice(0, 5) : [];
    const bestFor = Array.isArray(data.bestFor) ? data.bestFor.slice(0, 8) : [];
    const weapons = Array.isArray(data.weapons) ? data.weapons.slice(0, 2) : [];
    const weaponSet = data.weaponSet && typeof data.weaponSet === 'object' ? data.weaponSet : null;
    const armorSet = data.armorSet && typeof data.armorSet === 'object' ? data.armorSet : null;
    const priorityStats = Array.isArray(data.priorityStats) ? data.priorityStats.slice(0, 12) : [];
    const innerWays = Array.isArray(data.innerWays) ? data.innerWays.slice(0, 4) : [];
    const mysticArts = Array.isArray(data.mysticArts) ? data.mysticArts.slice(0, 8) : [];
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO user_builds (
         id, slug, title, summary, description, difficulty,
         roles_json, best_for_json, weapons_json, weapon_set_json, armor_set_json,
         priority_stats_json, inner_ways_json, mystic_arts_json,
         owner_id, owner_name, owner_avatar, created_at, updated_at
       ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19)`
    )
      .bind(
        id,
        slug,
        title,
        summary,
        description,
        difficulty,
        JSON.stringify(roles),
        JSON.stringify(bestFor),
        JSON.stringify(weapons),
        weaponSet ? JSON.stringify(weaponSet) : null,
        armorSet ? JSON.stringify(armorSet) : null,
        JSON.stringify(priorityStats),
        JSON.stringify(innerWays),
        JSON.stringify(mysticArts),
        user.id,
        user.globalName || user.username,
        user.avatar,
        nowIso,
        nowIso
      )
      .run();

    return json({ ok: true, id, slug }, 201);
  }

  // --- User Builds: Update ---
  if (path === '/api/builds' && method === 'PUT') {
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Chưa đăng nhập.' }, 401);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'Thiếu id build.' }, 400);

    const existing = await env.DB.prepare('SELECT owner_id FROM user_builds WHERE id = ?1')
      .bind(id)
      .first<{ owner_id: string }>();
    if (!existing) return json({ error: 'Không tìm thấy build.' }, 404);
    if (existing.owner_id !== user.id && !isAdminUser(user.id, env)) {
      return json({ error: 'Bạn không có quyền sửa build này.' }, 403);
    }

    let data: Record<string, unknown>;
    try {
      data = await request.json();
    } catch {
      return json({ error: 'JSON không hợp lệ.' }, 400);
    }

    const title = String(data.title || '').trim().slice(0, 120);
    if (title.length < 2) return json({ error: 'Tên build phải có ít nhất 2 ký tự.' }, 400);

    const summary = String(data.summary || '').trim().slice(0, 300);
    const description = String(data.description || '').trim().slice(0, 12000);
    const difficulty = String(data.difficulty || 'Trung bình').slice(0, 40);
    const roles = Array.isArray(data.roles) ? data.roles.slice(0, 5) : [];
    const bestFor = Array.isArray(data.bestFor) ? data.bestFor.slice(0, 8) : [];
    const weapons = Array.isArray(data.weapons) ? data.weapons.slice(0, 2) : [];
    const weaponSet = data.weaponSet && typeof data.weaponSet === 'object' ? data.weaponSet : null;
    const armorSet = data.armorSet && typeof data.armorSet === 'object' ? data.armorSet : null;
    const priorityStats = Array.isArray(data.priorityStats) ? data.priorityStats.slice(0, 12) : [];
    const innerWays = Array.isArray(data.innerWays) ? data.innerWays.slice(0, 4) : [];
    const mysticArts = Array.isArray(data.mysticArts) ? data.mysticArts.slice(0, 8) : [];
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `UPDATE user_builds
       SET title=?1, summary=?2, description=?3, difficulty=?4,
           roles_json=?5, best_for_json=?6, weapons_json=?7,
           weapon_set_json=?8, armor_set_json=?9, priority_stats_json=?10,
           inner_ways_json=?11, mystic_arts_json=?12, updated_at=?13
       WHERE id=?14`
    )
      .bind(
        title,
        summary,
        description,
        difficulty,
        JSON.stringify(roles),
        JSON.stringify(bestFor),
        JSON.stringify(weapons),
        weaponSet ? JSON.stringify(weaponSet) : null,
        armorSet ? JSON.stringify(armorSet) : null,
        JSON.stringify(priorityStats),
        JSON.stringify(innerWays),
        JSON.stringify(mysticArts),
        nowIso,
        id
      )
      .run();

    return json({ ok: true, id });
  }

  // --- User Builds: Delete ---
  if (path === '/api/builds' && method === 'DELETE') {
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Chưa đăng nhập.' }, 401);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'Thiếu id build.' }, 400);

    const existing = await env.DB.prepare('SELECT owner_id FROM user_builds WHERE id = ?1')
      .bind(id)
      .first<{ owner_id: string }>();
    if (!existing) return json({ error: 'Không tìm thấy build.' }, 404);
    if (existing.owner_id !== user.id && !isAdminUser(user.id, env)) {
      return json({ error: 'Bạn không có quyền xóa build này.' }, 403);
    }

    await env.DB.batch([
      env.DB.prepare('DELETE FROM comments WHERE build_id = ?1').bind(id),
      env.DB.prepare('DELETE FROM user_builds WHERE id = ?1').bind(id),
    ]);
    return json({ ok: true });
  }

  // --- User Tips: List ---
  if (path === '/api/tips' && method === 'GET') {
    await ensureTipsTable(env.DB);
    const { results } = await env.DB.prepare(
      `SELECT id, slug, title, category, summary, body,
              owner_id, owner_name, owner_avatar, created_at, updated_at
       FROM user_tips
       ORDER BY created_at DESC
       LIMIT 200`
    ).all();
    return json({ tips: results || [] });
  }

  // --- User Tips: Get Single ---
  if (path === '/api/tips/item' && method === 'GET') {
    await ensureTipsTable(env.DB);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'Thiếu id tip.' }, 400);
    const row = await env.DB.prepare('SELECT * FROM user_tips WHERE id = ?1 OR slug = ?1')
      .bind(id)
      .first();
    if (!row) return json({ error: 'Không tìm thấy tip.' }, 404);
    return json({ tip: row });
  }

  // --- User Tips: Create ---
  if (path === '/api/tips' && method === 'POST') {
    await ensureTipsTable(env.DB);
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Bạn cần đăng nhập bằng Discord để đăng Tip & Trick.' }, 401);

    let data: Record<string, unknown>;
    try {
      data = await request.json();
    } catch {
      return json({ error: 'JSON không hợp lệ.' }, 400);
    }

    const title = String(data.title || '').trim().slice(0, 140);
    if (title.length < 3) return json({ error: 'Tiêu đề phải có ít nhất 3 ký tự.' }, 400);

    const body = String(data.body || '').trim().slice(0, 15000);
    if (body.length < 10) return json({ error: 'Nội dung tip phải có ít nhất 10 ký tự.' }, 400);

    const id = `t${crypto.randomUUID().replace(/-/g, '').slice(0, 10)}`;
    const slug = makeSlug(title, id);
    const category = String(data.category || 'Mẹo chung').trim().slice(0, 40) || 'Mẹo chung';
    const rawSummary = String(data.summary || '').trim();
    const summary = (rawSummary || body.replace(/\s+/g, ' ').slice(0, 160)).slice(0, 300);
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO user_tips (
         id, slug, title, category, summary, body,
         owner_id, owner_name, owner_avatar, created_at, updated_at
       ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)`
    )
      .bind(
        id,
        slug,
        title,
        category,
        summary,
        body,
        user.id,
        user.globalName || user.username,
        user.avatar,
        nowIso,
        nowIso
      )
      .run();

    return json({ ok: true, id, slug }, 201);
  }

  // --- User Tips: Delete ---
  if (path === '/api/tips' && method === 'DELETE') {
    await ensureTipsTable(env.DB);
    const user = await getSessionUser(request, env);
    if (!user) return json({ error: 'Chưa đăng nhập.' }, 401);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return json({ error: 'Thiếu id tip.' }, 400);

    const existing = await env.DB.prepare('SELECT owner_id FROM user_tips WHERE id = ?1')
      .bind(id)
      .first<{ owner_id: string }>();
    if (!existing) return json({ error: 'Không tìm thấy tip.' }, 404);
    if (existing.owner_id !== user.id && !isAdminUser(user.id, env)) {
      return json({ error: 'Bạn không có quyền xóa tip này.' }, 403);
    }

    await env.DB.batch([
      env.DB.prepare('DELETE FROM comments WHERE build_id = ?1').bind(`tip:${id}`),
      env.DB.prepare('DELETE FROM user_tips WHERE id = ?1').bind(id),
    ]);
    return json({ ok: true });
  }

  // --- WWM Giftcodes Proxy (cached 5m, primary + fallback) ---
  if (path === '/api/wwm-codes' && method === 'GET') {
    const sources = [
      'https://codes-feed.yar.gg/codes.json',
      'https://wwmcodes.com/api/codes',
    ];
    let lastStatus = 502;
    for (const src of sources) {
      try {
        const upstream = await fetch(src, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; HungBlog/1.0)',
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(8000),
          cf: { cacheTtl: 300, cacheEverything: true },
        } as RequestInit);

        if (upstream.ok) {
          const body = await upstream.text();
          return new Response(body, {
            status: 200,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': 'public, max-age=300',
            },
          });
        }
        lastStatus = upstream.status;
      } catch {
        lastStatus = 504;
      }
    }

    return json({ error: `Không thể tải danh sách code (${lastStatus}).` }, 502);
  }

  return json({ error: 'Not found' }, 404);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Internal error';
        return json({ error: msg }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
