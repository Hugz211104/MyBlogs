export interface VisualItem {
  name: string;
  sub: string;
  icon: string;
  badge?: string;
  tone?: 'gold' | 'jade' | 'cyan' | 'amber' | 'rose';
}

export interface GearVisual {
  slotLabel: string;
  name: string;
  enName: string;
  icon: string;
  twoPc: string;
  fourPc: string;
  altSet?: { name: string; icon: string };
}

export interface RotationStep {
  step: string;
  weapon: string;
  action: string;
  icon: string;
}

export interface BuildKit {
  pathLabel: string;
  roleLabel: string;
  weapons: VisualItem[];
  innerWays: VisualItem[];
  gear: GearVisual[];
  stats: string[];
  mysticSkills: VisualItem[];
  rotation: RotationStep[];
  proTips: { title: string; detail: string }[];
}

export const TIER_LIST_GEAR_SETS = {
  offensive: [
    { name: 'Bộ Chim Cắt Bay', en: 'Hawkwing', icon: '/images/wwm/companion/weapon-sets/hawkwing-set.png', twoPc: '+Tỷ Lệ Ý Hội', fourPc: 'Ý Hội +1,8–2% Ngoại Công ×5 tầng (5s)', fit: 'Minh Kim · Ảnh / Hồng, Khiên Ti · Ngọc' },
    { name: 'Bộ Yến Quy', en: 'Swallowcall', icon: '/images/wwm/companion/weapon-sets/swallowcall-set.png', twoPc: '+Ngoại Công Tối Thiểu', fourPc: 'Đánh Nhẹ +12% ST HP & bonus dưới 40% Khí', fit: 'Phá Trúc · Phong / Túy' },
    { name: 'Bộ Liên Tinh', en: 'Stars Align', icon: '/images/wwm/companion/weapon-sets/stars-align-set.png', twoPc: '+Ngoại Công Tối Thiểu', fourPc: '+3% ST Võ Học ×5 tầng, nhân thêm tầm 4m–8m', fit: 'Phá Trúc · Trần' },
    { name: 'Bộ Đoạn Nhạc', en: 'Shattered Ridge', icon: '/images/wwm/companion/weapon-sets/shattered-ridge-set.png', twoPc: '+Ngoại Công Tối Thiểu', fourPc: 'Đỡ đòn / đánh boss +5% ST HP & +5% Biến Chiêu', fit: 'Liệt Thạch · Quân' },
    { name: 'Bộ Mưa Thời Vụ', en: 'Rainwhisper', icon: '/images/wwm/companion/weapon-sets/rainwhisper-set.png', twoPc: '+Sinh Lực Tối Đa', fourPc: '+10% Crit DMG & Hồi Máu (+15% khi có Khiên)', fit: 'Liệt Thạch · Uy (Tank)' },
    { name: 'Bộ Hoán Hoa', en: 'Ivorybloom', icon: '/images/wwm/companion/weapon-sets/ivorybloom-set.png', twoPc: '+Tỷ Lệ Bạo Kích', fourPc: 'Đầy HP +5% Tỉ lệ & +15% hiệu quả Crit Heal/DMG', fit: 'Khiên Ti · Lâm (Healer)' },
    { name: 'Bộ Liễu Khói', en: 'Veil of the Willow', icon: '/images/wwm/companion/weapon-sets/veil-of-the-willow-set.png', twoPc: '+Tỷ Lệ Chính Xác', fourPc: 'Xen kẽ chuỗi Đánh Nhẹ ↔ Nặng khuếch đại đòn', fit: 'Khiên Ti · Ngọc' },
  ],
  defensive: [
    { name: 'Bộ Ưng Dương', en: 'Eaglerise', icon: '/images/wwm/companion/armor-sets/eaglerise-set.png', fourPc: 'DoT/Heal tích 5 tầng -1,2% ST; đủ 5 bật Eagle Guard -45% đòn boss', fit: 'Minh Kim · Ảnh, Healer' },
    { name: 'Bộ Dị Tướng', en: 'Formbend', icon: '/images/wwm/companion/armor-sets/formbend-set.png', fourPc: 'Kéo dài Khiên +2s & giảm 20% ST HP khi >85% Khí', fit: 'Minh Kim · Hồng, Tank' },
    { name: 'Bộ Ngự Vô Khuyết', en: 'Flawless Defense', icon: '/images/wwm/companion/armor-sets/flawless-defense-set.png', fourPc: 'Giảm thẳng 5% ST; dưới 60% HP giảm thêm tới 5%', fit: 'Tank, Khiên Ti · Ngọc' },
    { name: 'Bộ Giang Ninh', en: 'Calmwaters', icon: '/images/wwm/companion/armor-sets/calmwaters-set.png', fourPc: 'Perfect Dodge 50% hồi 3% Max HP & +10 Endurance', fit: 'Phá Trúc · Phong / Trần' },
    { name: 'Bộ Huyền Giáp', en: 'Obsidian Armor', icon: '/images/wwm/companion/armor-sets/obsidian-armor-set.png', fourPc: 'Dưới Tenacity giảm 5% ST HP & giảm tỉ lệ bị Crit/Ý Hội', fit: 'Liệt Thạch · Quân' },
    { name: 'Bộ Bước Lăng Ba', en: 'Agile Steps', icon: '/images/wwm/companion/armor-sets/agile-steps-set.png', fourPc: 'Đỡ đòn giảm 20% ST trong 2s (tối đa ×3 tầng, CD 60s)', fit: 'Liệt Thạch · Quân (Parry)' },
  ],
  topPicks: [
    {
      rank: 'TOP #1 DPS',
      title: 'Minh Kim · Ảnh',
      href: '/builds/wmg-tich-cu-cuu-kiem-cuu-khuc',
      desc: 'Nổ Chảy Máu vượt trội ở trận boss dài',
      w1: '/images/wwm/companion/weapon-image/strategic-sword-3.png',
      w2: '/images/wwm/companion/weapon-image/heavenquaker-spear-3.png',
      tone: 'cyan' as const,
    },
    {
      rank: 'TOP #1 HEALER',
      title: 'Khiên Ti · Lâm',
      href: '/builds/wmg-healer-duoc-dien-dan-hon',
      desc: 'Ô bơm bị động + Quạt cứu & hồi sinh chuẩn tổ đội',
      w1: '/images/wwm/companion/weapon-image/panacea-fan-3.png',
      w2: '/images/wwm/companion/weapon-image/soulshade-umbrella-3.png',
      tone: 'jade' as const,
    },
    {
      rank: 'TOP #1 TANK',
      title: 'Liệt Thạch · Uy',
      href: '/builds/wmg-than-phu-dao-tank',
      desc: 'Khiêu khích, gắn Vulnerability & Khiên HP siêu dày',
      w1: '/images/wwm/companion/weapon-image/thundercry-blade-3.png',
      w2: '/images/wwm/companion/weapon-image/stormbreaker-spear-3.png',
      tone: 'amber' as const,
    },
  ],
};

export const BUILD_VISUAL_KITS: Record<string, BuildKit> = {
  'wmg-tich-cu-cuu-kiem-cuu-khuc': {
    pathLabel: 'Minh Kim · Ảnh (Bellstrike - Umbra)',
    roleLabel: 'DPS Chảy Máu · Boss dài',
    weapons: [
      { name: 'Tích Cự Cửu Kiếm', sub: 'Strategic Sword · Gieo & Nổ 5 tầng Bleed', icon: '/images/wwm/companion/weapon-image/strategic-sword-3.png', badge: 'Chính' },
      { name: 'Cửu Khúc Kinh Thần Thương', sub: 'Heavenquaker Spear · Buff River Flow & Soul Shaken', icon: '/images/wwm/companion/weapon-image/heavenquaker-spear-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Kiếm Khí Tung Hoành', sub: 'Sword Horizon · Nổ High Bleeding', icon: '/images/wwm/companion/internal-arts/sword-horizon.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Trục Lang Tâm Kinh', sub: "Wolfchaser's Art · Hạ mốc combo", icon: '/images/wwm/companion/internal-arts/wolfchaser-s-art.png', badge: '#2', tone: 'cyan' },
      { name: 'Ngưng Thần Chương', sub: 'Insightful Strike · Khuếch đại DoT T6', icon: '/images/wwm/companion/internal-arts/insightful-strike.png', badge: '#3', tone: 'jade' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST toàn diện', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Chim Cắt Bay',
        enName: 'Hawkwing',
        icon: '/images/wwm/companion/weapon-sets/hawkwing-set.png',
        twoPc: '+Tỷ Lệ Ý Hội (Affinity Rate)',
        fourPc: 'Kích Ý Hội cộng 1,8–2% Ngoại Công/5s (×5 tầng)',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Ưng Dương',
        enName: 'Eaglerise',
        icon: '/images/wwm/companion/armor-sets/eaglerise-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'DoT tích 5 tầng -1,2% ST; đủ 5 bật Eagle Guard -45% đòn boss',
      },
    ],
    stats: ['Tỷ Lệ Ý Hội', 'Kình (Power)', 'Ngoại Công Tối Đa', 'Xuyên Giáp Ngoại Công', 'Công Minh Kim Tối Đa'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối & cắt hậu chiêu', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Áp sát & bào Khí', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Cháy nổ phụ", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Kích nổ Ignition', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Kiếm', action: 'Inner Track Slash T2 phủ đủ 5 Bleed', icon: '/images/wwm/companion/weapon-image/strategic-sword-3.png' },
      { step: '02', weapon: 'Thương', action: 'Sober Sorrow lấy River Flow + Drifting Thrust T1', icon: '/images/wwm/companion/weapon-image/heavenquaker-spear-3.png' },
      { step: '03', weapon: 'Kiếm', action: 'Inner Balance III → Crosswind Blade nổ High Bleeding', icon: '/images/wwm/companion/weapon-image/strategic-sword-3.png' },
      { step: '04', weapon: 'Cắt nhịp', action: 'Soaring Spin áp sát & reset trước khi rụng buff', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
    ],
    proTips: [
      { title: 'Cắt hậu chiêu tức thì', detail: 'Nhấp Deflect hoặc Weapon Swap ngay khi số sát thương nổ để bỏ 0,3–0,5s thu vũ khí.' },
      { title: 'Tránh đè lửa Raid 10 người', detail: 'Ignition của Dragon’s Breath dễ bị ghi đè; team đông lửa hãy giữ nhịp Kiếm–Thương thuần.' },
    ],
  },

  'wmg-than-phu-dao-tank': {
    pathLabel: 'Liệt Thạch · Uy (Stonesplit - Might)',
    roleLabel: 'Main Tank · Khiên & Khiêu Khích',
    weapons: [
      { name: 'Thán Phu Đao Pháp', sub: 'Thundercry Blade · Khiên HP & Tụ lực Tầng 3', icon: '/images/wwm/companion/weapon-image/thundercry-blade-3.png', badge: 'Chính' },
      { name: 'Bát Phương Phong Lôi Thương', sub: 'Stormbreaker Spear · Khiêu khích & Vulnerability', icon: '/images/wwm/companion/weapon-image/stormbreaker-spear-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Sơn Hà Tuyệt Vận', sub: 'Exquisite Scenery · Đỡ đòn phản công miễn phí', icon: '/images/wwm/companion/internal-arts/exquisite-scenery.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Kháng Tạo Đại Pháp', sub: 'Art of Resistance · Kéo dài Khiên & ST', icon: '/images/wwm/companion/internal-arts/art-of-resistance.png', badge: '#2', tone: 'amber' },
      { name: 'Dĩ Kinh Dịch Võ', sub: 'Adaptive Steel · +20% Crit DMG tụ lực Đao', icon: '/images/wwm/companion/internal-arts/adaptive-steel.png', badge: '#3', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Giữ áp lực & thù hận', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'jade' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Mưa Thời Vụ',
        enName: 'Rainwhisper',
        icon: '/images/wwm/companion/weapon-sets/rainwhisper-set.png',
        twoPc: '+Sinh Lực Tối Đa (Max HP)',
        fourPc: '+10% Crit DMG & Hồi Máu (+15% nữa khi đang có Khiên HP)',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Ngự Vô Khuyết',
        enName: 'Flawless Defense',
        icon: '/images/wwm/companion/armor-sets/flawless-defense-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Giảm 5% ST thẳng + tới 5% thêm khi HP dưới 60%',
        altSet: { name: 'hoặc Bộ Dị Tướng (Formbend +2s Khiên)', icon: '/images/wwm/companion/armor-sets/formbend-set.png' },
      },
    ],
    stats: ['Công Liệt Thạch', 'Sinh Lực Tối Đa (Max HP)', 'Kình ≥ Thể (DPS) / Thể (Trâu)', 'Ngoại Công', 'Tỷ Lệ Bạo Kích'],
    mysticSkills: [
      { name: 'Vô Tướng Kim Thân', sub: 'Golden Body · Chống sốc cơ chế đỏ', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Giữ aggro khi boss nhảy', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Thái Cực', sub: 'Tai Chi · Gom quái con không tốn Chiến Ý', icon: '/images/wwm/companion/mystic-arts/tai-chi.png' },
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Chèn nhịp chờ CD', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thương', action: 'Storm Roar khiêu khích → Thunder Shock gắn Vulnerability', icon: '/images/wwm/companion/weapon-image/stormbreaker-spear-3.png' },
      { step: '02', weapon: 'Đao', action: "Predator's Shield (+2 Chiến Ý) & đỡ đúng 1 đòn thường", icon: '/images/wwm/companion/weapon-image/thundercry-blade-3.png' },
      { step: '03', weapon: 'Đao', action: 'Xả Avalanche / Galecloud Cleave Tầng 3 dưới Khiên', icon: '/images/wwm/companion/weapon-image/thundercry-blade-3.png' },
      { step: '04', weapon: 'Thương', action: 'Quay lại làm mới Storm Roar & Vulnerability', icon: '/images/wwm/companion/weapon-image/stormbreaker-spear-3.png' },
    ],
    proTips: [
      { title: 'Xoay mặt boss khỏi đội', detail: 'Sau Storm Roar, đứng đối diện phía ngược lại nhóm DPS/Healer để hứng gọn đòn quét nón.' },
      { title: 'Bật Khiên trước Tầng 3', detail: 'Luôn giữ Predator’s Shield lúc bổ Avalanche để ăn trọn +25% Crit DMG từ Rainwhisper 4 món.' },
    ],
  },

  'wmg-mong-say-du-xuan-tuc-tu-hanh-van': {
    pathLabel: 'Phá Trúc · Trần (Bamboocut - Dust)',
    roleLabel: 'DPS Tầm Trung & AOE',
    weapons: [
      { name: 'Mộng Say Du Xuân', sub: 'Everspring Umbrella · Ném Ô & Perfect Catch', icon: '/images/wwm/companion/weapon-image/everspring-umbrella-3.png', badge: 'Chính' },
      { name: 'Túc Tử Hành Vân', sub: 'Unfettered Rope Dart · Soulbreak & Soul Return', icon: '/images/wwm/companion/weapon-image/unfettered-rope-dart-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Thiên Doanh Nhất Hô', sub: 'Phantom Rally · Ô Ảo Ảnh nổ Resonance', icon: '/images/wwm/companion/internal-arts/phantom-rally.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Thằng Chu Hành Mộc', sub: 'Towline Sweep · Kéo dài Soulbreak 21s', icon: '/images/wwm/companion/internal-arts/towline-sweep.png', badge: '#2', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST ổn định', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#3', tone: 'jade' },
      { name: 'Đại Đường Ca', sub: 'Song of Tang · Crit DMG & hồi phục nhẹ', icon: '/images/wwm/companion/internal-arts/song-of-tang.png', badge: '#4', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Liên Tinh',
        enName: 'Stars Align',
        icon: '/images/wwm/companion/weapon-sets/stars-align-set.png',
        twoPc: '+Ngoại Công Tối Thiểu (Min Phys)',
        fourPc: 'Tích 5 tầng (+3% ST Võ Học/tầng), nhân thêm ở khoảng cách 4m–8m',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Giang Ninh',
        enName: 'Calmwaters',
        icon: '/images/wwm/companion/armor-sets/calmwaters-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Perfect Dodge 50% hồi 3% Max HP & +10 Endurance',
      },
    ],
    stats: ['Mẫn (Agility)', 'Ngoại Công Tối Thiểu', 'Công Phá Trúc Tối Thiểu', 'Tỷ Lệ Bạo Kích', 'Công Phá Trúc Tối Đa'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối & thoát áp sát', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Thái Cực', sub: 'Tai Chi · Giữ cự ly vàng 4m–8m', icon: '/images/wwm/companion/mystic-arts/tai-chi.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Bào Khí & né AoE', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Vô Tướng Kim Thân', sub: 'Golden Body · Giữ tầng Stars Align', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thằng Tiêu', action: 'Gồng lấy nấc đầu → Soul Sweep tích 7 Soul Loss nổ Soulbreak', icon: '/images/wwm/companion/weapon-image/unfettered-rope-dart-3.png' },
      { step: '02', weapon: 'Thằng Tiêu', action: 'Bồi Burn and Bury khi đã có Soulbreak + Soul Return', icon: '/images/wwm/companion/weapon-image/unfettered-rope-dart-3.png' },
      { step: '03', weapon: 'Ô', action: 'Scarlet Spin (Flower Burial) → Returning Umbrellas + Perfect Catch', icon: '/images/wwm/companion/weapon-image/everspring-umbrella-3.png' },
      { step: '04', weapon: 'Ô', action: 'Cyclone Waltz né / đổi chỗ Ô Ảo Ảnh rồi reset lại Thằng Tiêu', icon: '/images/wwm/companion/weapon-image/everspring-umbrella-3.png' },
    ],
    proTips: [
      { title: 'Giữ tầm vàng 4m–8m', detail: 'Lướt lùi nhẹ sau khi ném ô để ăn trọn bonus tầm xa của Stars Align và nhìn rõ quỹ đạo Perfect Catch.' },
      { title: 'Đổi chỗ Ô Ảo Ảnh né AOE', detail: 'Dùng Cyclone Waltz dịch chuyển tới Phantom Umbrella để thoát chiêu đỏ mà không đứt combo.' },
    ],
  },

  'wmg-song-dao-thang-tieu': {
    pathLabel: 'Phá Trúc · Phong (Bamboocut - Wind)',
    roleLabel: 'DPS Cận Chiến Tốc Độ Cao',
    weapons: [
      { name: 'Nê Lê Tam Cấu', sub: 'Infernal Twinblades · Xả chuỗi 5 hit Flamelash', icon: '/images/wwm/companion/weapon-image/infernal-twinblades-3.png', badge: 'Chính' },
      { name: 'Túc Tử Du Trần', sub: 'Mortal Rope Dart · Vendetta & Rodent Rampage', icon: '/images/wwm/companion/weapon-image/mortal-rope-dart-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Vong Xuyên Tuyệt Hưởng', sub: 'Echoes of Oblivion · Cường hóa 5 hit Flamelash', icon: '/images/wwm/companion/internal-arts/echoes-of-oblivion.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Tâm Di Nê Ngư', sub: 'Vendetta · Kéo dài setup & hồi Token', icon: '/images/wwm/companion/internal-arts/vendetta.png', badge: '#2', tone: 'cyan' },
      { name: 'Kết Cấu Đoạn Thạch', sub: 'Breaking Point · Xuyên giáp khi boss Exhausted', icon: '/images/wwm/companion/internal-arts/breaking-point.png', badge: '#3', tone: 'rose' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST toàn vòng lặp', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'jade' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Yến Quy',
        enName: 'Swallowcall',
        icon: '/images/wwm/companion/weapon-sets/swallowcall-set.png',
        twoPc: '+Ngoại Công Tối Thiểu (Min Phys)',
        fourPc: 'Đánh Nhẹ +12% ST HP & thưởng mạnh khi địch dưới 40% Khí',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Giang Ninh',
        enName: 'Calmwaters',
        icon: '/images/wwm/companion/armor-sets/calmwaters-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Perfect Dodge 50% hồi 3% Max HP & +10 Endurance',
      },
    ],
    stats: ['Tỷ Lệ Ý Hội', 'Thế (Momentum)', 'Ngoại Công (Min)', 'Công Phá Trúc', 'Tỷ Lệ Bạo Kích'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Bám sát & cắt hậu chiêu', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Đẩy boss xuống <40% Khí', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Cháy nổ pha Exhausted", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Kích nổ khi chuột CD', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thằng Tiêu', action: "Giữ Rodent's Resilience đúng 1,5s lấy 2 tầng buff", icon: '/images/wwm/companion/weapon-image/mortal-rope-dart-3.png' },
      { step: '02', weapon: 'Thằng Tiêu', action: 'Bladebound Guide gắn Vendetta → gọi Rodent Rampage', icon: '/images/wwm/companion/weapon-image/mortal-rope-dart-3.png' },
      { step: '03', weapon: 'Song Đao', action: 'Nạp Karmic Flame → bật Flamelash xả đủ chuỗi 5 hit', icon: '/images/wwm/companion/weapon-image/infernal-twinblades-3.png' },
      { step: '04', weapon: 'Song Đao', action: "Chốt Calamity's Greed giảm CD rồi quay về bù chuột", icon: '/images/wwm/companion/weapon-image/infernal-twinblades-3.png' },
    ],
    proTips: [
      { title: 'Đu dây áp sát miễn phí', detail: 'Trên boss lớn, Bladebound Guide kéo thẳng bạn tới sát boss — dùng ngay khi boss nhảy xa.' },
      { title: 'Bật Flamelash dưới 40% Khí', detail: 'Gom Chuột + Swallowcall 4 món + Breaking Point lúc boss sắp kiệt sức cho cú burst cực đại.' },
    ],
  },

  'wmg-du-quat-cuu-trung-thanh-son': {
    pathLabel: 'Khiên Ti · Ngọc (Silkbind - Jade)',
    roleLabel: 'DPS Tầm Xa · Mưa Đạn & Truy Kích',
    weapons: [
      { name: 'Cửu Trùng Xuân Sắc', sub: 'Vernal Umbrella · Mưa đạn Blossom & Unfading Flower', icon: '/images/wwm/companion/weapon-image/vernal-umbrella-3.png', badge: 'Chính' },
      { name: 'Thanh Sơn Chấp Bút', sub: 'Inkwell Fan · Jadewind Shield & dấu Lingering Bone', icon: '/images/wwm/companion/weapon-image/inkwell-fan-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Hoa Thượng Nguyệt Lệnh', sub: 'Blossom Barrage · Tăng ST đường đạn Ô', icon: '/images/wwm/companion/internal-arts/blossom-barrage.png', badge: '#1 Lõi', tone: 'gold' },
      { name: 'Túng Địa Trích Tinh', sub: 'Star Reacher · Khuếch đại dấu Lingering Bone', icon: '/images/wwm/companion/internal-arts/star-reacher.png', badge: '#2 Lõi', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST ổn định 2 vũ khí', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#3 Lõi', tone: 'jade' },
      { name: 'Chinh Nhân Quy', sub: 'Envigorated Warrior · (hoặc Fivefold Bleed)', icon: '/images/wwm/companion/internal-arts/envigorated-warrior.png', badge: '#4 Linh hoạt', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Chim Cắt Bay',
        enName: 'Hawkwing',
        icon: '/images/wwm/companion/weapon-sets/hawkwing-set.png',
        twoPc: '+Tỷ Lệ Ý Hội (Affinity Rate)',
        fourPc: 'Kích Ý Hội tích 1,8–2% Ngoại Công ×5 tầng',
        altSet: { name: 'hoặc Bộ Liễu Khói (Veil of the Willow)', icon: '/images/wwm/companion/weapon-sets/veil-of-the-willow-set.png' },
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Ngự Vô Khuyết',
        enName: 'Flawless Defense',
        icon: '/images/wwm/companion/armor-sets/flawless-defense-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Giảm 5% ST thẳng + tới 5% thêm khi máu dưới 60%',
      },
    ],
    stats: ['Công Khiên Ti Tối Đa', 'Ngoại Công Tối Thiểu', 'Tỷ Lệ Ý Hội', 'Tỷ Lệ Bạo Kích', 'Mẫn (Agility)'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối sát thương sau Quạt', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Thái Cực', sub: 'Tai Chi · Đẩy lùi quái giữ cự ly', icon: '/images/wwm/companion/mystic-arts/tai-chi.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Bào Khí & né vùng đỏ', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Vô Tướng Kim Thân', sub: 'Golden Body · Che nhịp đáp đất', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Quạt', action: 'Jadewind Shield dựng tường gió kích Enhanced Trajectory', icon: '/images/wwm/companion/weapon-image/inkwell-fan-3.png' },
      { step: '02', weapon: 'Ô', action: 'Spring Sorrow → tụ lực Spring Away tích ≥50 Blossom', icon: '/images/wwm/companion/weapon-image/vernal-umbrella-3.png' },
      { step: '03', weapon: 'Ô → Quạt', action: 'Ném Unfading Flower → đổi Quạt tự gắn Lingering Bone', icon: '/images/wwm/companion/weapon-image/inkwell-fan-3.png' },
      { step: '04', weapon: 'Quạt', action: 'Xả Heavy Pursuit + Soaring Spin rồi thu ô hoàn 15 Blossom', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
    ],
    proTips: [
      { title: 'Parry Cancel lúc tiếp đất', detail: 'Nhấp Deflect hoặc lướt ngang ngay khi đáp từ Spring Away để không bị boss vồ.' },
      { title: 'Tự gắn dấu Lingering Bone', detail: 'Từ Global 2.4+, dấu của đồng đội không còn dùng chung — luôn tự bấm Peak’s Springless Silence.' },
    ],
  },

  'wmg-healer-duoc-dien-dan-hon': {
    pathLabel: 'Khiên Ti · Lâm (Silkbind - Deluge)',
    roleLabel: 'Main Healer · Hồi Sinh & Hỗ Trợ Tổ Đội',
    weapons: [
      { name: 'Minh Xuyên Dược Điển', sub: 'Panacea Fan · Cloudburst, Water Clone & Hồi Sinh', icon: '/images/wwm/companion/weapon-image/panacea-fan-3.png', badge: 'Chính' },
      { name: 'Thiên Hương Dẫn Hồn Cổ', sub: 'Soulshade Umbrella · Hồi máu bị động & Buff đội', icon: '/images/wwm/companion/weapon-image/soulshade-umbrella-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Quân Thần Dược', sub: 'Royal Remedy · Cường hóa Water Clone & Dew', icon: '/images/wwm/companion/internal-arts/royal-remedy.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Hạnh Hoa Bất Kiến', sub: 'Restoring Blossom · Tăng Hồi Máu Bạo Kích', icon: '/images/wwm/companion/internal-arts/restoring-blossom.png', badge: '#2', tone: 'jade' },
      { name: 'Thiên Ti Cổ', sub: 'Mending Loom · Dùng Ô tạo Dew & tự hồi', icon: '/images/wwm/companion/internal-arts/mending-loom.png', badge: '#3', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng hiệu quả công & hồi phục', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Hoán Hoa',
        enName: 'Ivorybloom',
        icon: '/images/wwm/companion/weapon-sets/ivorybloom-set.png',
        twoPc: '+Tỷ Lệ Bạo Kích (Critical Rate)',
        fourPc: 'Giữ Đầy HP nhận +5% Tỉ lệ & +15% hiệu quả Crit Heal/DMG',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Ưng Dương',
        enName: 'Eaglerise',
        icon: '/images/wwm/companion/armor-sets/eaglerise-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Hồi máu liên tục tích 5 tầng -1,2% ST & bật Eagle Guard -45% đòn boss',
      },
    ],
    stats: ['Công Khiên Ti Tối Thiểu', 'Ngoại Công', 'Mẫn (Agility)', 'Tỷ Lệ Bạo Kích', 'Max HP / Giảm CD'],
    mysticSkills: [
      { name: 'Vô Tướng Kim Thân', sub: 'Golden Body · Trụ vững khi cứu/hồi sinh', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Lao tới cứu đồng đội xa', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Phụ DPS lúc đội đầy HP", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Hybrid DPS hỗ trợ Raid', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Ô', action: 'Floating Grace → Echoes thả Ô tự hồi & buff đội', icon: '/images/wwm/companion/weapon-image/soulshade-umbrella-3.png' },
      { step: '02', weapon: 'Quạt', action: 'Đặt trước Cloudburst đón đầu pha AOE & tạo Water Clone', icon: '/images/wwm/companion/weapon-image/panacea-fan-3.png' },
      { step: '03', weapon: 'Quạt', action: 'Đánh nặng tầm xa nạp Dew + chèn lửa khi cả đội khỏe', icon: '/images/wwm/companion/weapon-image/panacea-fan-3.png' },
      { step: '04', weapon: 'Cấp cứu', action: 'Giữ 50 Dew cho 1 nhịp Light Dust (hoặc Hồi Sinh)', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
    ],
    proTips: [
      { title: 'Giữ bản thân 100% HP', detail: 'Tự hồi trước để giữ buff Ivorybloom (+5% tỉ lệ & +15% hiệu quả Hồi Máu Bạo Kích).' },
      { title: 'Không bấm đúp Light Dust', detail: 'Bấm liên tiếp chỉ ghi đè chứ không cộng dồn — bọc người thứ 2 bằng Cloudburst + Ô.' },
    ],
  },

  'wmg-tram-tuyet-thap-phuong-pha-tran': {
    pathLabel: 'Liệt Thạch · Quân (Stonesplit - Strength)',
    roleLabel: 'DPS Đỡ Đòn & Bùng Nổ Tụ Lực',
    weapons: [
      { name: 'Trảm Tuyết Đao Pháp', sub: 'Snowparting Blade · Tạo Đao Thế & Inner Passion', icon: '/images/wwm/companion/weapon-image/snowparting-blade-3.png', badge: 'Tạo thế' },
      { name: 'Thập Phương Phá Trận', sub: 'Phalanxbane Blade · Iron Guards & Burning Heart', icon: '/images/wwm/companion/weapon-image/phalanxbane-blade-3.png', badge: 'Kết liễu' },
    ],
    innerWays: [
      { name: 'Sương Thiên Bạch Dạ', sub: 'Frost-Clad Night · Tăng ST Snowbreak Spring', icon: '/images/wwm/companion/internal-arts/frost-clad-night.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Cô Trung Bất Tử', sub: 'Steadfast Devotion · Tăng ST Burning Heart & An Tây Quân', icon: '/images/wwm/companion/internal-arts/steadfast-devotion.png', badge: '#2', tone: 'amber' },
      { name: 'Xuyên Hầu Quyết', sub: 'Throat-Piercing Art · Thưởng chuỗi biến chiêu', icon: '/images/wwm/companion/internal-arts/throat-piercing-art.png', badge: '#3', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST ổn định', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'jade' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Đoạn Nhạc',
        enName: 'Shattered Ridge',
        icon: '/images/wwm/companion/weapon-sets/shattered-ridge-set.png',
        twoPc: '+Ngoại Công Tối Thiểu (Min Phys)',
        fourPc: 'Đỡ đòn/đánh boss +5% ST HP & +5% Biến Chiêu/Hỗ Trợ (5s)',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Huyền Giáp',
        enName: 'Obsidian Armor',
        icon: '/images/wwm/companion/armor-sets/obsidian-armor-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Dưới Tenacity giảm 5% ST HP & giảm tỉ lệ bị Crit/Ý Hội',
        altSet: { name: 'hoặc Bộ Bước Lăng Ba (Agile Steps)', icon: '/images/wwm/companion/armor-sets/agile-steps-set.png' },
      },
    ],
    stats: ['Mẫn (Agility)', 'Công Liệt Thạch Tối Thiểu', 'Tỷ Lệ Bạo Kích', 'Ngoại Công', 'Kình (Power)'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối nhịp sau Burning Heart', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Áp sát & bào Khí boss', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
      { name: 'Vô Tướng Kim Thân', sub: 'Golden Body · Che lúc gồng Burning Heart', icon: '/images/wwm/companion/mystic-arts/golden-body.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Bồi phụ khi boss gục", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thập Phương', action: 'Legion Summoner gọi Iron Guards → Swap Cancel sang Trảm Tuyết', icon: '/images/wwm/companion/weapon-image/phalanxbane-blade-3.png' },
      { step: '02', weapon: 'Trảm Tuyết', action: "General's Bane + Deflect → Frozen Under Spring → Snowbreak Spring", icon: '/images/wwm/companion/weapon-image/snowparting-blade-3.png' },
      { step: '03', weapon: 'Trảm Tuyết', action: 'Lấy buff Inner Passion (giảm phí Burning Heart còn 1 thanh)', icon: '/images/wwm/companion/weapon-image/snowparting-blade-3.png' },
      { step: '04', weapon: 'Thập Phương', action: 'Đổi về xả Burning Heart gồng nhanh ăn trọn 5s Shattered Ridge', icon: '/images/wwm/companion/weapon-image/phalanxbane-blade-3.png' },
    ],
    proTips: [
      { title: 'Làm mới Iron Guards miễn phí', detail: 'Bản 2.4+: Bấm lại Soul Burning lúc đang gồng để nổ Total Annihilation & reset thời gian Iron Guards.' },
      { title: 'Chọn phòng cụ theo ping', detail: 'Ping thấp tự tin Parry dùng Agile Steps; ping cao trao đổi chiêu chọn Obsidian Armor ổn định hơn.' },
    ],
  },

  'wmg-vo-danh-kiem-thuong-pve': {
    pathLabel: 'Minh Kim · Hồng (Bellstrike - Splendor)',
    roleLabel: 'DPS Toàn Diện · Dễ Làm Quen Nhất',
    weapons: [
      { name: 'Kiếm Pháp Vô Danh', sub: 'Nameless Sword · Chùm Kiếm Khí Sword Morph T2', icon: '/images/wwm/companion/weapon-image/nameless-sword-3.png', badge: 'Chính' },
      { name: 'Vô Danh Thương Pháp', sub: "Nameless Spear · Qiankun's Lock & Storm Dance", icon: '/images/wwm/companion/weapon-image/nameless-spear-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Vô Danh Tâm Pháp', sub: 'Sword Morph · Biến tụ lực T2 thành đa đạo kiếm khí', icon: '/images/wwm/companion/internal-arts/sword-morph.png', badge: '#1 Ưu tiên', tone: 'gold' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST toàn diện', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#2', tone: 'jade' },
      { name: 'Uy Mãnh Ca', sub: 'Battle Anthem · Tăng ST tụ lực đánh boss', icon: '/images/wwm/companion/internal-arts/battle-anthem.png', badge: '#3', tone: 'cyan' },
      { name: 'Dĩ Kinh Dịch Võ', sub: "Adaptive Steel · (hoặc Mountain's Might giữ Endurance)", icon: '/images/wwm/companion/internal-arts/adaptive-steel.png', badge: '#4 Linh hoạt', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Nhẫn · Ngọc Bài)',
        name: 'Bộ Chim Cắt Bay',
        enName: 'Hawkwing',
        icon: '/images/wwm/companion/weapon-sets/hawkwing-set.png',
        twoPc: '+Tỷ Lệ Ý Hội (Affinity Rate)',
        fourPc: 'Mỗi đòn Ý Hội tích 1,8–2% Ngoại Công/5s (×5 tầng)',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Hộ Uyển · Hộ Cước)',
        name: 'Bộ Dị Tướng',
        enName: 'Formbend',
        icon: '/images/wwm/companion/armor-sets/formbend-set.png',
        twoPc: '+Phòng Thủ Ngoại Công',
        fourPc: 'Kéo dài Khiên +2s & giảm 20% ST HP khi >85% Khí',
      },
    ],
    stats: ['Tỷ Lệ Ý Hội', 'Thế (Momentum)', 'Ngoại Công Tối Đa', 'Công Minh Kim Tối Đa', 'Tỷ Lệ Bạo Kích'],
    mysticSkills: [
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối mượt giữa 2 đợt tụ lực', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Dành cho pha Exhausted", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Kích nổ Ignition lúc boss gục', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Né vòng đỏ & bào Khí', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thương', action: "Qiankun's Lock → Deflect hủy hoạt ảnh → đổi sang Kiếm", icon: '/images/wwm/companion/weapon-image/nameless-spear-3.png' },
      { step: '02', weapon: 'Kiếm', action: 'Bật Khiên Khí / Peerless Stance → thả Vagrant Sword T2 (Đợt 1)', icon: '/images/wwm/companion/weapon-image/nameless-sword-3.png' },
      { step: '03', weapon: 'Kiếm', action: 'Shadow Step → tụ lực thả ngay Đợt 2 trong cửa sổ 5 giây', icon: '/images/wwm/companion/weapon-image/nameless-sword-3.png' },
      { step: '04', weapon: 'Burst', action: 'Soaring Spin + bộ Lửa / Storm Dance khi boss Exhausted', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
    ],
    proTips: [
      { title: 'Không chèn lửa giữa 2 đợt kiếm', detail: 'Để dành Dragon’s Breath → Drunken Poet cho pha boss Exhausted để không lỡ cửa sổ 5s của Shadow Step.' },
      { title: 'Deflect cắt Qiankun’s Lock', detail: 'Nhấp Deflect ngay khi Thương chạm boss rồi đổi Kiếm để tiết kiệm gần 1 giây thừa mỗi vòng.' },
    ],
  },

  'wmg-quyen-thang-tieu-pha-truc-dien': {
    pathLabel: 'Phá Trúc · Diên (Bamboocut - Kite)',
    roleLabel: 'DPS Khống Chế & Burst · Min Phys Tier A',
    weapons: [
      { name: 'Thiên Chí Thùy Tượng', sub: 'Heavenwill Gauntlets · Tụ lực dồn sát thương chính', icon: '/images/wwm/companion/weapon-image/heavenwill-gauntlets-3.png', badge: 'Chính' },
      { name: 'Thiên Cơ Tác Thiên', sub: 'Skygrasp Rope Dart · Gom quái & mở Heaven’s Will', icon: '/images/wwm/companion/weapon-image/skygrasp-rope-dart-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Soaring High', sub: 'Tâm pháp trấn phái Quyền (T6)', icon: '/images/wwm/companion/internal-arts/soaring-high.png', badge: '#1 Cốt lõi', tone: 'gold' },
      { name: 'Sky Gripped', sub: 'Cường hóa chuỗi Thiên Chí (T6)', icon: '/images/wwm/companion/internal-arts/sky-gripped.png', badge: '#2 Cốt lõi', tone: 'cyan' },
      { name: 'Envigorated Warrior', sub: 'Khuếch đại sát thương PvE (T6)', icon: '/images/wwm/companion/internal-arts/envigorated-warrior.png', badge: '#3', tone: 'jade' },
      { name: 'Dịch Thủy Ca / Breaking Point', sub: 'Morale Chant hoặc Breaking Point (Speedrun)', icon: '/images/wwm/companion/internal-arts/breaking-point.png', badge: '#4 Linh hoạt', tone: 'amber' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Đĩa · Ngọc Bội)',
        name: 'Bộ Etherwrath',
        enName: 'Etherwrath',
        icon: '/images/wwm/companion/weapon-sets/etherwrath-set.png',
        twoPc: 'Chuẩn Phá Trúc · Diên (Min Phys Tier A)',
        fourPc: 'Cộng hưởng sát thương võ học Quyền & Thằng Tiêu (Arsenal: Bamboocut)',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Quần · Tay)',
        name: 'Exalted Righteousness / Calmwaters',
        enName: 'PvE Exalted / PvP Calmwaters',
        icon: '/images/wwm/companion/armor-sets/calmwaters-set.png',
        twoPc: 'Giảm ST tuyến đầu',
        fourPc: 'PvE dùng Exalted Righteousness · PvP đổi sang Calmwaters',
      },
    ],
    stats: ['12 Min Phys', '8 Agility', 'Crit ≥ 76%', 'Precision 98–100%', 'Affinity < 15%', '2 All Mystic Skill'],
    mysticSkills: [
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Dồn nổ kết hợp Dragon Breath', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Tối ưu 2 dòng All Mystic Skill", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối nhịp & áp sát', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Lăng Vân Đạp', sub: 'Cloud Steps · Bào Khí & né cơ chế', icon: '/images/wwm/companion/mystic-arts/cloud-steps.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Thằng Tiêu', action: 'Gom mục tiêu & thiết lập tài nguyên Heaven’s Will', icon: '/images/wwm/companion/weapon-image/skygrasp-rope-dart-3.png' },
      { step: '02', weapon: 'Quyền', action: 'Đổi sang Quyền xả đòn tụ lực chính (Định âm: Gauntlets Charge Skill)', icon: '/images/wwm/companion/weapon-image/heavenwill-gauntlets-3.png' },
      { step: '03', weapon: 'Kỳ Thuật', action: 'Chèn Dragon Breath + Drunken Poet / Soaring Spin tận dụng 2 dòng Mystic', icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
    ],
    proTips: [
      { title: 'Build Min Atk (Tier A) mạnh hơn Max', detail: 'Khóa 12 Min Phys + 8 Agility + 2 All Mystic Skill + Cung Precision; tuyệt đối tránh dòng Affinity.' },
      { title: 'Script Critical LV.96', detail: 'Khi đi Raid hãy dùng Script Critical LV.96 (hiệu quả hơn LV.100) kèm Food Phys Atk LV.100.' },
    ],
  },

  'wmg-trong-quat-khien-ti-vu': {
    pathLabel: 'Khiên Ti · Vũ (Silkbind - Wings)',
    roleLabel: 'DPS / Hỗ Trợ Tổ Đội · Min Phys Tier A',
    weapons: [
      { name: 'Văn Động Nghệ Thường', sub: 'Museflow Waist Drum · Nhịp trống buff & Special Skill', icon: '/images/wwm/companion/weapon-image/museflow-waist-drum-3.png', badge: 'Chính' },
      { name: 'Hạnh Du Thảo Dã', sub: 'Willowbend Fan · Cơ động & khống chế tầm trung', icon: '/images/wwm/companion/weapon-image/willowbend-fan-3.png', badge: 'Phụ' },
    ],
    innerWays: [
      { name: 'Harmony Song & Zephyr Whispers', sub: '2 Tâm pháp trấn phái Trống – Quạt (T6)', icon: '/images/wwm/companion/weapon-image/museflow-waist-drum-3.png', badge: '#1–2 Cốt lõi', tone: 'gold' },
      { name: 'Ink and Strings / Envigorated Warrior', sub: 'Tăng sát thương PvE & GvG (T6)', icon: '/images/wwm/companion/internal-arts/envigorated-warrior.png', badge: '#3', tone: 'cyan' },
      { name: 'Dịch Thủy Ca', sub: 'Morale Chant · Tăng ST ổn định (T6)', icon: '/images/wwm/companion/internal-arts/morale-chant.png', badge: '#4', tone: 'jade' },
    ],
    gear: [
      {
        slotLabel: '4 MÓN CÔNG (Vũ khí · Đĩa · Ngọc Bội)',
        name: 'Bộ Cloudshear',
        enName: 'Cloudshear',
        icon: '/images/wwm/companion/weapon-sets/ivorybloom-set.png',
        twoPc: 'Chuẩn Khiên Ti · Vũ (Min Phys Tier A)',
        fourPc: 'Tối ưu sát thương Trống – Quạt & Arsenal Silkbind',
      },
      {
        slotLabel: '4 MÓN THỦ (Mũ · Áo · Quần · Tay)',
        name: 'Reinchime / Calmwaters',
        enName: 'PvE Reinchime / PvP Rainwhisper & Calmwaters',
        icon: '/images/wwm/companion/armor-sets/calmwaters-set.png',
        twoPc: 'Ổn định tuyến trung',
        fourPc: 'PvE dùng Reinchime · PvP đổi sang Rainwhisper & Calmwaters',
      },
    ],
    stats: ['12 Min Phys', '8 Agility', 'Crit ≥ 76%', 'Precision 98–100%', 'Affinity < 15%', '2 All Mystic Skill'],
    mysticSkills: [
      { name: 'Thái Bạch Túy Nguyệt', sub: 'Drunken Poet · Nổ sát thương Kỳ Thuật', icon: '/images/wwm/companion/mystic-arts/drunken-poet.png' },
      { name: 'Thần Long Phun Lửa', sub: "Dragon's Breath · Hưởng trọn 2 dòng All Mystic", icon: '/images/wwm/companion/mystic-arts/dragon-s-breath.png' },
      { name: 'Kỵ Long Hồi Mã', sub: 'Soaring Spin · Nối nhịp an toàn', icon: '/images/wwm/companion/mystic-arts/soaring-spin.png' },
      { name: 'Tiêu Ngâm Thiên Lãng', sub: 'Flute of Tides · Dọn quái & GvG cực mạnh', icon: '/images/wwm/companion/mystic-arts/flute-of-the-tides.png' },
    ],
    rotation: [
      { step: '01', weapon: 'Trống', action: 'Kích hoạt nhịp Trống & Special Skill (Định âm 4 giáp: Drum Special Skill)', icon: '/images/wwm/companion/weapon-image/museflow-waist-drum-3.png' },
      { step: '02', weapon: 'Quạt', action: 'Đổi sang Quạt rỉa tầm trung, giữ khoảng cách & hồi nhịp', icon: '/images/wwm/companion/weapon-image/willowbend-fan-3.png' },
      { step: '03', weapon: 'Kỳ Thuật', action: 'Xả Dragon Breath + Drunken Poet / Flute of Tides hưởng 2 dòng Mystic', icon: '/images/wwm/companion/mystic-arts/flute-of-the-tides.png' },
    ],
    proTips: [
      { title: 'Build Min Atk (Tier A) là chuẩn nhất', detail: '12 Min Phys + 8 Agility + 6 Crit + 3 Precision + 2 All Mystic Skill + Cung Precision.' },
      { title: 'Mạnh nhất ở Tổ Đội & GvG', detail: 'Nhịp trống hỗ trợ nhiều đồng đội cùng lúc phát huy tối đa giá trị khi đi Raid/GvG.' },
    ],
  },
};
