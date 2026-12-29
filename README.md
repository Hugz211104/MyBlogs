# Hưng's Blog (Astro Static Blog)

Blog tĩnh cá nhân xây dựng bằng **Astro + TypeScript + Content Collections**, tối ưu triển khai miễn phí lên **Cloudflare Pages** (`tenban.pages.dev`).

## Chạy local

```bash
npm install
npm run dev
```

Build production static (`dist/`):

```bash
npm run check
npm run build
```

## Triển khai lên Cloudflare Pages

1. Đẩy mã nguồn lên GitHub repository (không commit file cài đặt `.exe`, `.zip`, video vào repo).
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn repo và cấu hình:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Cập nhật `site` trong `astro.config.mjs` và `SITE.url` trong `src/lib/site.ts` thành domain `https://<tenban>.pages.dev` của bạn.

---

## System Architecture & Engineering Trade-offs

```mermaid
flowchart LR
    U["Browser / Desktop & Mobile Clients"] --> CF["Cloudflare Edge (wrangler.jsonc)"]
    CF -->|"Static routes"| A["Static Assets (dist/ built by Astro Content Collections)"]
    CF -->|"run_worker_first: /api/*"| W["Cloudflare Worker (src/worker.ts)"]
    W --> D1[("Cloudflare D1 (myblogs-db: 0001_init, 0002_user_tips)")]
```

### Architecture Decisions & Trade-offs

| Decision | Why Chosen | Trade-off & Mitigation |
| --- | --- | --- |
| **Astro Static Assets + selective Worker (`run_worker_first: ["/api/*"]`)** | Content pages serve directly from Cloudflare's edge cache with zero Worker invocations, while dynamic endpoints (`/api/wwm-codes`, comments, tips) execute on the same origin with no CORS complexity. | Build step required when publishing new Markdown posts; acceptable for a blog where reads vastly outnumber writes. |
| **Cloudflare D1 (SQLite at the Edge)** | Zero cold-start serverless SQL database bound directly to the Worker with versioned SQL migrations (`migrations/`), generous free tier, and native compatibility with companion desktop/mobile apps. | Single-region write throughput is lower than distributed PostgreSQL; well-suited for blog metadata, tips, and redeem-code lists. |
| **Markdown Content Collections instead of Headless CMS** | Git-versioned articles with TypeScript schema validation, zero external CMS downtime or monthly fees, and fast local editing. | Non-technical writers cannot edit via a web dashboard; mitigated by adding D1-backed user-submitted tips and comments for dynamic community input. |
