import type { MetaTeam } from '../types';

export const META_TEAMS: MetaTeam[] = [
  // 1. CAMPAIGN & TOWERS (5)
  {
    id: 'primal-chaos-core',
    name: {
      vi: 'Primal Chaos — Cổng Hỗn Mang (Aeon Rista 2026)',
      en: 'Primal Chaos — Chaos Gate Core (Aeon Rista 2026)',
    },
    mode: 'campaign',
    pveSubMode: 'campaign',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'aeon-rista', role: { vi: 'Cổng Primal Chaos (+300 Nộ)', en: 'Primal Chaos Gate (+300 Energy)' } },
      backBot: { heroId: 'florence', role: { vi: 'Sạc Nộ & Buff Sát Thương', en: 'Energy & DMG Amp' } },
      midTop: { heroId: 'hel', role: { vi: 'Chủ lực Chaos càn quét', en: 'Chaos Carry Sweep' } },
      midBot: { heroId: 'estarith', role: { vi: 'Miễn chọn mục tiêu & CC', en: 'Untargetable & Buff' } },
      front: { heroId: 'lionheart-sekhet', role: { vi: 'Tanker Chaos tuyến đầu', en: 'UR Chaos Frontline' } },
    },
    summary: {
      vi: 'Aeon Rista (A0+) mở Cổng Hỗn Mang hồi ngay +300 Energy cho toàn bộ tướng Chaos và khóa trần hồi máu địch, kết hợp Chaos Resonance 5/5 siêu mạnh.',
      en: 'Aeon Rista (A0+) opens Chaos Gate restoring +300 Energy to all Chaos allies while applying HP Block and maxing Chaos Resonance.',
    },
    substitutes: [
      { replaceHeroId: 'lionheart-sekhet', alternatives: ['sekhet', 'noctis-tokinibara'] },
      { replaceHeroId: 'hel', alternatives: ['achlys-alice', 'everblight-shah-torre', 'agnes'] },
    ],
  },
  {
    id: 'primal-order-core',
    name: {
      vi: 'Primal Order — Hồi Âm Vĩnh Hằng (Wistful Feng 2026)',
      en: 'Primal Order — Eternal Echo (Wistful Feng 2026)',
    },
    mode: 'campaign',
    pveSubMode: 'campaign',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'akashic', role: { vi: 'Tăng tốc & Miễn khống chế', en: 'Speed / Anti-CC' } },
      backBot: { heroId: 'singularity-lunox', role: { vi: 'Hồi sinh & Khiên toàn đội', en: 'Revive / Heal' } },
      midTop: { heroId: 'wistful-feng', role: { vi: 'Chủ lực Primal Order', en: 'Primal Order Carry' } },
      midBot: { heroId: 'infinia-crocell', role: { vi: 'Sát thương chuẩn AoE', en: 'UR True DMG Nuke' } },
      front: { heroId: 'sentient-alina', role: { vi: 'Tạo khiên & Chắn sốc dame', en: 'Shields / Anti-Burst' } },
    },
    summary: {
      vi: 'Kích hoạt đồng thời Primal Order và Cộng hưởng 5 Order (+25% HP/ATK). Khiên của Alina & SLunox kích hoạt Karmic Domain (+20% ATK & +100% Energy khi nhận đòn).',
      en: 'Triggers Primal Order + 5x Basic Resonance (+25% HP/ATK). Team shields activate Karmic Domain (+20% ATK & +100% Dmg-Taken Energy).',
    },
    substitutes: [
      { replaceHeroId: 'sentient-alina', alternatives: ['eos-silvanna'] },
      { replaceHeroId: 'infinia-crocell', alternatives: ['crocell', 'feng'] },
    ],
  },
  {
    id: 'astral-time-pause',
    name: {
      vi: 'Astral Time Pause — Ngưng Đọng Thời Gian (5x Astral 2026)',
      en: 'Astral Time Pause (5x Astral PvE Meta 2026)',
    },
    mode: 'campaign',
    pveSubMode: 'campaign',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'infinia-crocell', role: { vi: 'Pháp sư sát thương chuẩn', en: 'True DMG Nuke' } },
      backBot: { heroId: 'omniversal-akashic', role: { vi: 'Giải hiệu ứng & Tăng tốc', en: 'Energy / Cleanse' } },
      midTop: { heroId: 'skuld-norns', role: { vi: 'Chủ lực & Giảm cost Ult', en: 'Astral Carry' } },
      midBot: { heroId: 'aeltara', role: { vi: 'Đốt % HP & Hồi phục', en: '%HP DMG / Heal' } },
      front: { heroId: 'tsukuyomi', role: { vi: 'Tanker Đóng băng tuyến đầu', en: 'Astral Tank / CC' } },
    },
    summary: {
      vi: 'Kích đủ cả 5 mốc Cộng hưởng Astral Time Pause (+30% ATK/Crit, hồi 30% máu mất, +400 Agility, +100/-100 Nộ) trong khi Skuld giảm 90 Energy Ult mỗi lần dừng thời gian.',
      en: 'Activates all 5 Time Pause milestones while Skuld discounts Astral Ult costs by -90 Energy per pause.',
    },
    substitutes: [
      { replaceHeroId: 'omniversal-akashic', alternatives: ['beatrice', 'medusa'] },
      { replaceHeroId: 'tsukuyomi', alternatives: ['noctis-tokinibara'] },
    ],
  },
  {
    id: 'mid-esme-apostae',
    name: {
      vi: 'Mid-Game Chuẩn — Vòng Xoay Esmeralda + Apostae',
      en: 'Mid-Budget Meta — Esmeralda + Apostae CC Chain',
    },
    mode: 'campaign',
    pveSubMode: 'towers',
    tier: 'S',
    budget: 'mid',
    slots: {
      backTop: { heroId: 'angela', role: { vi: 'Búp bê lên Esmeralda', en: 'Doll on Esmeralda' } },
      backBot: { heroId: 'miracle-clara', role: { vi: 'Bất tử cứu đội đầu trận', en: 'Death Immunity Save' } },
      midTop: { heroId: 'apostae', role: { vi: 'Xạ thủ nổ theo CC', en: 'CC-Chain Carry' } },
      midBot: { heroId: 'esmeralda', role: { vi: 'Xoay Ult câm lặng toàn đội', en: 'AoE Silence Spin' } },
      front: { heroId: 'edith', role: { vi: 'Nhảy gom quái & Khiêu khích', en: 'Leap Group & Taunt' } },
    },
    summary: {
      vi: 'Đội hình leo Chiến dịch & Tháp cực mạnh không cần UR: Edith nhảy gom quái, Esmeralda xoay bão câm lặng kích nổ nội tại Apostae liên hoàn.',
      en: 'Zero-UR Campaign powerhouse: Edith groups enemies, Esmeralda spins Silence to continuously proc Apostae strikes.',
    },
    substitutes: [
      { replaceHeroId: 'apostae', alternatives: ['arcus-miya', 'pharsa'] },
      { replaceHeroId: 'edith', alternatives: ['silvanna', 'ruby'] },
    ],
  },
  {
    id: 'f2p-starter-push',
    name: {
      vi: 'Tân Thủ / F2P Dễ Nuôi — Leo Ải & Tháp Cơ Bản',
      en: 'Beginner / F2P Push — Accessible Core Lineup',
    },
    mode: 'campaign',
    pveSubMode: 'beginner',
    tier: 'S',
    budget: 'f2p',
    slots: {
      backTop: { heroId: 'angela', role: { vi: 'Sạc Nộ + Búp bê (ưu tiên 1)', en: 'Energy Battery (#1 Priority)' } },
      backBot: { heroId: 'nana', role: { vi: 'Hồi sinh & Hồi máu', en: 'Revive & Sustain' } },
      midTop: { heroId: 'arcus-miya', role: { vi: 'Xạ thủ Hybrid gánh dame', en: 'Hybrid Carry DPS' } },
      midBot: { heroId: 'silvanna', role: { vi: 'Đấu sĩ khiên siêu dày', en: 'Shield Fighter' } },
      front: { heroId: 'ruby', role: { vi: 'Tank gom quái & hút máu', en: 'Grouping Tank' } },
    },
    summary: {
      vi: '100% tướng 5 hệ cơ bản & Hybrid cực dễ lấy từ Wishlist và Cửa hàng. Dùng tốt từ đầu game đến tận Chiến dịch chương 55+.',
      en: '100% wishlist/shop accessible heroes carrying smoothly from early game past Campaign Chapter 55.',
    },
    substitutes: [
      { replaceHeroId: 'ruby', alternatives: ['edith'] },
      { replaceHeroId: 'nana', alternatives: ['miracle-clara', 'naiad-rafaela'] },
    ],
  },

  // 2. MINOS TRIAL (3)
  {
    id: 'minos-trial-1',
    name: {
      vi: 'Minos Trial 1 — Dunescape (440k+ Điểm)',
      en: 'Minos Trial 1 — Dunescape (440k+ Top Meta)',
    },
    mode: 'minos',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Life Form 6',
    stageRule: {
      vi: 'Thử thách 1/4: Không được dùng trùng tướng sang các bản đồ Minos Trial 2, 3, 4.',
      en: 'Trial 1 of 4: Heroes used here cannot be reused in Trials 2, 3, or 4.',
    },
    slots: {
      backTop: { heroId: 'gord', role: { vi: 'Cần Orlay • Enigma Mark', en: 'Orlay Req. • Enigma Mark' } },
      backBot: { heroId: 'heartcore-angela', role: { vi: 'Tối thiểu 3★ đỏ • Dragon Jade', en: 'Min 3★ Red • Dragon Jade' } },
      midTop: { heroId: 'ethereal-zhuxin', role: { vi: 'Chủ lực chính • Gem 2 T1', en: 'Main Carry • Gem 2 T1' } },
      midBot: { heroId: 'stillframe-marcel', role: { vi: 'SV30 • Staff of Aurora', en: 'SV30 • Staff of Aurora' } },
      front: { heroId: 'akashic', role: { vi: 'SSR Akashic • SV30 • Jade', en: 'SSR Akashic • SV30 • Jade' } },
    },
    summary: {
      vi: 'Đội hình chữ X đạt 440k+ điểm nhưng vẫn giữ được Agnes cho Trial 4 và để dành UR Omniversal Akashic cho Trial 3.',
      en: '440k+ X-formation keeping Agnes free for Trial 4 and saving UR Omniversal Akashic for Trial 3.',
    },
    substitutes: [
      { replaceHeroId: 'heartcore-angela', alternatives: ['everblight-shah-torre', 'shah-torre'] },
      { replaceHeroId: 'stillframe-marcel', alternatives: ['achlys-alice'] },
    ],
  },
  {
    id: 'minos-trial-2',
    name: {
      vi: 'Minos Trial 2 — Parched Waters (439k–442k)',
      en: 'Minos Trial 2 — Parched Waters (439k–442k)',
    },
    mode: 'minos',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Biophoton Reactor (min 5★)',
    stageRule: {
      vi: 'Luật ải: Khóa Ultimate — sát thương đến từ Đánh thường và Kỹ năng chủ động!',
      en: 'Stage Rule: Basic attacks & non-Ult skills only — Ultimates disabled!',
    },
    slots: {
      backTop: { heroId: 'crocell', role: { vi: 'SSR • Staff of Aurora', en: 'SSR • Staff of Aurora' } },
      backBot: { heroId: 'naiad-rafaela', role: { vi: 'Hồi máu & Buff • Aurora', en: 'Sustain/ATK • Aurora' } },
      midTop: { heroId: 'florence', role: { vi: 'Buff lõi • Cần Orlay • Aurora', en: 'Core Buffer • Orlay • Aurora' } },
      midBot: { heroId: 'estarith', role: { vi: '1–2★ đỏ dùng tốt • Aurora', en: '1–2 Red★ ok • Aurora' } },
      front: { heroId: 'melodic-lunabelle', role: { vi: 'Ngôi sao chính • Dragon Jade', en: 'Main Star • Dragon Jade' } },
    },
    summary: {
      vi: 'Tháo giáp các tướng Hỗ trợ nếu Biophoton Reactor chưa tự khóa vào Melodic Lunabelle để tối đa sát thương đánh thường.',
      en: 'Unequip armor on supports if Biophoton Reactor does not automatically lock onto Melodic Lunabelle.',
    },
    substitutes: [
      { replaceHeroId: 'crocell', alternatives: ['mecha-layla', 'arcus-miya'] },
      { replaceHeroId: 'florence', alternatives: ['singularity-lunox'] },
    ],
  },
  {
    id: 'minos-trial-3',
    name: {
      vi: 'Minos Trial 3 — Sands of Ordeal (471k+)',
      en: 'Minos Trial 3 — Sands of Ordeal (471k+)',
    },
    mode: 'minos',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: "Leviathan's Head",
    stageRule: {
      vi: 'Canh giữ Ult Rista đến giây ~40 để tối ưu +20k–25k điểm.',
      en: 'Hold Rista Ult until ~40s to gain +20k–25k extra points.',
    },
    slots: {
      backTop: { heroId: 'skuld-norns', role: { vi: 'UR Carry phụ • Dragon Jade', en: 'UR Sub-Carry • Jade' } },
      backBot: { heroId: 'rista', role: { vi: 'Giữ Ult đến ~40s • Jade', en: 'Hold Ult ~40s • Jade' } },
      midTop: { heroId: 'noctis-tokinibara', role: { vi: 'Chủ lực chính 471k • Jade', en: '471k Main Carry • Jade' } },
      midBot: { heroId: 'omniversal-akashic', role: { vi: 'UR Buff tốc • Dragon Jade', en: 'UR Speed Buffer • Jade' } },
      front: { heroId: 'wistful-feng', role: { vi: 'Tối thiểu 4★ đỏ • Lion Sword', en: 'Min 4 Red★ • Lion Sword' } },
    },
    summary: {
      vi: 'Wistful Feng 4★ đỏ giúp giảm -400 Energy Ult mở màn. Giữ Ult Rista đến khi cả 5 đồng đội nhận xong Demonic Thorns.',
      en: '4-red★ Wistful Feng cuts opening Ult cost by -400 Energy. Hold Rista Ult until all 5 allies have her buff.',
    },
    manualTiming: {
      vi: 'Tắt Auto Ult đầu trận: đợi Rista gắn xong buff cho đủ đồng đội ở ~40s rồi mới bật lại Auto.',
      en: 'Hold Rista Ult until ~40s when all 5 allies receive her buff (+20k–25k score boost).',
    },
    substitutes: [{ replaceHeroId: 'wistful-feng', alternatives: ['feng'] }],
  },
  {
    id: 'minos-trial-4',
    name: {
      vi: 'Minos Trial 4 — Fiery Downfall (426k–427k)',
      en: 'Minos Trial 4 — Fiery Downfall (426k–427k Top Meta)',
    },
    mode: 'minos',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Dark Whisperer (5★) / Time Cube',
    stageRule: {
      vi: 'Ải kỹ thuật cao nhất (kiểu Boss Bang hội!) — đòi hỏi canh bấm Ult thủ công cực kỳ chuẩn xác.',
      en: 'Most technical stage (Guild Boss style!) — demands surgical manual Ult control.',
    },
    slots: {
      backTop: { heroId: 'beatrice', role: { vi: 'Beatrice (Potion of Nature)', en: 'Beatrice (Potion of Nature)' } },
      backBot: { heroId: 'singularity-lunox', role: { vi: 'UR Lunox (A0+ • thay: Florence)', en: 'UR Lunox (A0+ • sub: Florence)' } },
      midTop: { heroId: 'aeon-rista', role: { vi: 'UR Rista (1★ đỏ ok • Magic Codex)', en: 'UR Rista (1 red ★ ok • Magic Codex)' } },
      midBot: { heroId: 'angela', role: { vi: 'SSR Angela (Búp bê lên Agnes)', en: 'SSR Angela (Doll on Agnes)' } },
      front: { heroId: 'agnes', role: { vi: 'Chủ lực chính (Glory Marksman)', en: 'Max Carry (Glory Marksman)' } },
    },
    summary: {
      vi: 'Đội hình chuẩn cuối 2026 đạt 426k–427k điểm! Singularity Lunox thế chỗ Florence (nếu bạn đi Trial 2 đạt 415k+ bằng UR Lunox thì đưa Florence sang đây để lấy điểm cao hơn nữa!). Chỉ dùng Dark Whisperer khi đạt 5★ vàng (nếu chưa đủ hãy dùng Microcosmos, Time Cube hoặc Essence of Fire).',
      en: 'Real Dec 2026 426k–427k squad! Singularity Lunox fills in for Florence (if your account can clear 415k+ in Trial 2 using UR Lunox, bring Florence here for even higher score!). Only use Dark Whisperer at 5 yellow ★ (otherwise Microcosmos, Time Cube, or Essence of Fire).',
    },
    manualTiming: {
      vi: '3 NGUYÊN TẮC VÀNG CANH TAY: (1) Tạm dừng đầu trận và TẮT auto-ult của Agnes (tránh lỗi búp bê Angela!) rồi chỉ bấm Ult Agnes ĐÚNG 3 LẦN (1-2-3; tuyệt đối không bấm lần 4!); (2) Gắn Potion of Nature cho Beatrice để cô Ult TRƯỚC lần Astral Time Pause đầu tiên (+15–20k điểm!); (3) Giữ Ult đầu của Aeon Rista đến ~40s (buff đủ cả đội), sau đó mới bật Auto!',
      en: '3 GOLDEN MANUAL RULES: (1) Pause at start and TURN OFF Agnes auto-ult gear (prevents Angela-doll bug!) and click Agnes Ult ONLY 3 TIMES (1-2-3; never click a 4th!); (2) Equip Potion of Nature on Beatrice so she Ults BEFORE the 1st Astral Time Pause (+15–20k pts!); (3) Hold Aeon Rista first Ult until ~40s (buff on all allies), then switch to Auto!',
    },
    substitutes: [
      { replaceHeroId: 'singularity-lunox', alternatives: ['florence'] },
      { replaceHeroId: 'beatrice', alternatives: ['hwang-jini'] },
    ],
  },

  // 3. GUILD BOSS (3)
  {
    id: 'guild-boss-monday',
    name: {
      vi: 'Thứ 2 — Statued Shocker (Top Meta Cuối 2026)',
      en: 'Monday — Statued Shocker (Top Meta Dec 2026)',
    },
    mode: 'guild_boss',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Life Form 6',
    slots: {
      backTop: { heroId: 'arcus-miya', role: { vi: 'Dragon Jade • Canh Ult', en: 'Dragon Jade • Timed Ult' } },
      backBot: { heroId: 'heartcore-angela', role: { vi: 'Gắn Búp bê lên Akashic', en: 'Doll on Akashic' } },
      midTop: { heroId: 'aeon-rista', role: { vi: '1★ đỏ dùng tốt • Magic Codex', en: '1 Red★ ok • Magic Codex' } },
      midBot: { heroId: 'akashic', role: { vi: 'Nhận Búp bê • Dragon Jade', en: 'Gets Doll • Dragon Jade' } },
      front: { heroId: 'agnes', role: { vi: 'Chủ lực • CHỈ BẤM 3 ULT!', en: 'Carry • 3 Ults Only!' } },
    },
    summary: {
      vi: 'Bộ 5 Guild Boss đạt ngưỡng sát thương kỷ lục cuối 2026 nhờ Heartcore Angela bơm Double Ult liên tục cho Akashic + cặp Agnes & Arcus Miya.',
      en: 'Top Dec 2026 Guild Boss lineup scaling Akashic buffs via Heartcore Angela Doll alongside Agnes & Arcus Miya.',
    },
    manualTiming: {
      vi: '1x Elite: Bấm Ult Aeon Rista lần đầu ~39–40s rồi spam; Ult Arcus Miya lần 1 ở ~44–45s (trong 1s sau khi tên nổ); Agnes chỉ bấm Ult đúng 3 lần cả trận!',
      en: '1x Elite: Rista 1st Ult ~39–40s then spam; Arcus Miya 1st Ult ~44–45s within 1s of arrow explosion; click Agnes Ult 3 times total!',
    },
    substitutes: [
      { replaceHeroId: 'heartcore-angela', alternatives: ['wistful-feng', 'angela'] },
      { replaceHeroId: 'aeon-rista', alternatives: ['mystic-mystia', 'beatrice'] },
      { replaceHeroId: 'agnes', alternatives: ['ophina'] },
    ],
  },
  {
    id: 'guild-boss-tuesday',
    name: {
      vi: 'Thứ 3 — Exoracial Chieftain (Tắt Elite Mode)',
      en: 'Tuesday — Exoracial Chieftain (Non-Elite Mode)',
    },
    mode: 'guild_boss',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Life Form 6',
    slots: {
      backTop: { heroId: 'arcus-miya', role: { vi: 'Dragon Jade • Canh 1:14', en: 'Dragon Jade • 1:14 Ult' } },
      backBot: { heroId: 'heartcore-angela', role: { vi: 'Búp bê lên Akashic', en: 'Doll on Akashic' } },
      midTop: { heroId: 'aeon-rista', role: { vi: 'Magic Codex / Jade', en: 'Magic Codex / Jade' } },
      midBot: { heroId: 'akashic', role: { vi: 'Nhận Búp bê • Dragon Jade', en: 'Gets Doll • Dragon Jade' } },
      front: { heroId: 'agnes', role: { vi: 'Chỉ bấm 3 Ult cả trận', en: '3 Ults Only!' } },
    },
    summary: {
      vi: 'Bỏ tích Elite Mode trước khi vào đánh để đồng bộ nhịp chiêu của Boss Thứ 3 và đạt mốc điểm tối đa.',
      en: 'Uncheck Elite Mode to align boss phase timing for maximum Tuesday Guild Boss damage.',
    },
    manualTiming: {
      vi: 'Tắt Elite Mode: Bấm Ult Aeon Rista lần 1 ở ~1:09–1:10; Arcus Miya lần 1 ở ~1:14–1:15; Agnes đúng 3 Ult.',
      en: 'Uncheck Elite Mode: Rista 1st Ult ~1:09–1:10, Miya ~1:14–1:15, Agnes 3 Ults total.',
    },
    substitutes: [
      { replaceHeroId: 'heartcore-angela', alternatives: ['wistful-feng', 'angela'] },
      { replaceHeroId: 'agnes', alternatives: ['ophina'] },
    ],
  },
  {
    id: 'guild-boss-wednesday',
    name: {
      vi: 'Thứ 4 — Wicked Seamonster (Tắt Elite Mode)',
      en: 'Wednesday — Wicked Seamonster (Non-Elite Mode)',
    },
    mode: 'guild_boss',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Life Form 6',
    slots: {
      backTop: { heroId: 'arcus-miya', role: { vi: 'Dragon Jade • Sát thương chính', en: 'Dragon Jade • DPS' } },
      backBot: { heroId: 'heartcore-angela', role: { vi: 'Thay thế: Wistful Feng', en: 'Sub: Wistful Feng' } },
      midTop: { heroId: 'aeon-rista', role: { vi: 'Bơm Energy & ATK', en: 'Energy & ATK Amp' } },
      midBot: { heroId: 'akashic', role: { vi: 'Nhận Búp bê / Kiếm', en: 'Gets Doll/Sword' } },
      front: { heroId: 'agnes', role: { vi: 'Chủ lực Xạ thủ Chaos', en: 'Chaos Marksman Carry' } },
    },
    summary: {
      vi: 'Giữ nguyên đội hình lõi Guild Boss 2026; nếu thiếu Heartcore Angela có thể thay bằng Wistful Feng (Kiếm gắn Akashic).',
      en: 'Core 2026 Wednesday Guild Boss lineup; Wistful Feng is an easy substitute for Heartcore Angela.',
    },
    substitutes: [
      { replaceHeroId: 'heartcore-angela', alternatives: ['wistful-feng', 'angela'] },
      { replaceHeroId: 'aeon-rista', alternatives: ['beatrice', 'rista'] },
    ],
  },

  // 4. APOCALYPSE DAWN (2)
  {
    id: 'apocalypse-endgame',
    name: {
      vi: 'Nightfall Temptress — Endgame (Tầng 85–100)',
      en: 'Nightfall Temptress — Top Meta / Endgame (Floors 85–100)',
    },
    mode: 'apocalypse',
    pveSubMode: 'boss',
    tier: 'S+',
    budget: 'endgame_ur',
    relic: 'Biophoton Reactor',
    slots: {
      backTop: { heroId: 'zhask', role: { vi: 'Bọ triệu hồi đỡ đòn tử', en: 'Summon Burst Soaker' } },
      backBot: { heroId: 'singularity-lunox', role: { vi: 'Hồi sinh & Khuếch đại', en: 'UR Revive / Amp' } },
      midTop: { heroId: 'florence', role: { vi: 'Wise Bet lên Zhask', en: 'Wise Bet on Zhask' } },
      midBot: { heroId: 'aeon-rista', role: { vi: 'Sạc Nộ & Buff ATK UR', en: 'UR Energy/ATK Buff' } },
      front: { heroId: 'feng', role: { vi: 'Ấn Kiếm đối xứng & Khiên', en: 'Opposite Buff / Shield' } },
    },
    summary: {
      vi: 'Bọ Ác Mộng của Zhask hấp thụ toàn bộ đòn dồn sát thương kết liễu của Boss, trong khi Florence + Feng + Aeon Rista đẩy sát thương lên tối đa.',
      en: "Zhask's Nightmaric Spawns soak lethal bursts while Florence, Feng, and Aeon Rista scale sustained damage.",
    },
    substitutes: [
      { replaceHeroId: 'aeon-rista', alternatives: ['rista'] },
      { replaceHeroId: 'singularity-lunox', alternatives: ['nana', 'omniversal-akashic'] },
    ],
  },
  {
    id: 'apocalypse-midgame',
    name: {
      vi: 'Nightfall Temptress — Mid-Game Không UR (Tầng 60–85)',
      en: 'Nightfall Temptress — Mid-Game Zero-UR (Floors 60–85)',
    },
    mode: 'apocalypse',
    pveSubMode: 'boss',
    tier: 'S',
    budget: 'mid',
    relic: 'Biophoton Reactor',
    slots: {
      backTop: { heroId: 'zhask', role: { vi: 'Chủ lực Triệu hồi', en: 'Summoner Carry' } },
      backBot: { heroId: 'nana', role: { vi: 'Hồi máu & Hồi sinh Rista', en: 'Heal / Revive' } },
      midTop: { heroId: 'florence', role: { vi: 'Buff Sát thương Boss', en: 'Damage Amp' } },
      midBot: { heroId: 'rista', role: { vi: 'Bơm Nộ & ATK', en: 'Energy / DMG Buff' } },
      front: { heroId: 'feng', role: { vi: 'Buff đối diện & Tuyến đầu', en: 'Opposite Buff / Front' } },
    },
    summary: {
      vi: 'Đội hình cộng đồng không cần UR: giữ Ult đầu của Rista đến khi buff xong cho chủ lực, dùng Nana hồi sinh nếu Rista bị gục.',
      en: 'Zero-UR community lineup: hold opening Rista Ult until buffs land, and let Nana revive Rista if needed.',
    },
    substitutes: [{ replaceHeroId: 'zhask', alternatives: ['achlys-alice'] }],
  },

  // 5. PVP / ARENA (3)
  {
    id: 'pvp-finalist-chaos-layla',
    name: {
      vi: 'PvP #1 Chung Kết Honor Arena — Chaos + Mecha Layla',
      en: 'PvP #1 Finalists — Chaos + Mecha Layla Core',
    },
    mode: 'pvp',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'heartcore-angela', role: { vi: 'Double Ultimate miễn phí', en: 'Double Ultimate Free' } },
      backBot: { heroId: 'mecha-layla', role: { vi: 'Miễn chọn mục tiêu & Đẩy lùi', en: 'Untargetable / CC' } },
      midTop: { heroId: 'everblight-shah-torre', role: { vi: 'Chủ lực Khóa hồi máu -80%', en: 'Carry Anti-Heal -80%' } },
      midBot: { heroId: 'genesis-shar', role: { vi: 'Phân thân & Mê hoặc không thể cản', en: 'Unblockable Clone/Charm' } },
      front: { heroId: 'apexis-cluster', role: { vi: 'Hút 45% sát thương toàn đội', en: 'Redirects 45% DMG' } },
    },
    summary: {
      vi: 'Chiếm ~90% Top 32 và cả 2 đội Chung kết Honor Arena cuối 2026. Điểm cộng lớn: giữ nguyên Sentient Alina, SLunox, Skuld và Noctis cho Đội 2 & 3.',
      en: 'Used by ~90% of Top 32 Honor Arena finalists while keeping Sentient Alina, SLunox, Skuld, and Noctis free for Teams 2 & 3.',
    },
    substitutes: [
      { replaceHeroId: 'mecha-layla', alternatives: ['mystic-mystia', 'sentient-alina'] },
      { replaceHeroId: 'everblight-shah-torre', alternatives: ['noctis-tokinibara', 'kryos-sinmara'] },
    ],
  },
  {
    id: 'pvp-5-chaos-anti-ult',
    name: {
      vi: 'PvP Biến Thể 5x Chaos — Khắc Chế Ultimate',
      en: 'PvP #1 Variant (5x Chaos) — Anti-Ultimate',
    },
    mode: 'pvp',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'heartcore-angela', role: { vi: 'Double Ult', en: 'Double Ult' } },
      backBot: { heroId: 'genesis-shar', role: { vi: 'Phân thân & Mê hoặc', en: 'Clone / Control' } },
      midTop: { heroId: 'mystic-mystia', role: { vi: 'Ngắt Ult chẵn & -40% Thương', en: 'Ult Interrupt / -40% DMG' } },
      midBot: { heroId: 'everblight-shah-torre', role: { vi: 'Chủ lực -80% Anti-Heal', en: 'Carry Anti-Heal' } },
      front: { heroId: 'apexis-cluster', role: { vi: 'Chuyển hướng 45% ST', en: 'Redirects 45% DMG' } },
    },
    summary: {
      vi: 'Kích hoạt tối đa 5/5 Chaos Resonance (+30% DEF, +25% Nộ nhận đòn, +15% Crit, +30% Crit DMG, +25 Agility) và ngắt mọi Ult thứ chẵn bằng Mystic Mystia.',
      en: 'Maxes all 5 Chaos Resonance tiers while Mystic Mystia cancels every even-numbered enemy Ultimate.',
    },
    substitutes: [
      { replaceHeroId: 'mystic-mystia', alternatives: ['mecha-layla', 'estarith'] },
      { replaceHeroId: 'genesis-shar', alternatives: ['noctis-tokinibara', 'lionheart-sekhet'] },
    ],
  },
  {
    id: 'pvp-5-astral-def-shred',
    name: {
      vi: 'PvP Chung Kết — 5x Astral Săn Phá Giáp (-50% DEF)',
      en: 'PvP Finalist — 5x Astral Def-Shred Hunt',
    },
    mode: 'pvp',
    tier: 'S+',
    budget: 'endgame_ur',
    slots: {
      backTop: { heroId: 'aeltara', role: { vi: 'Chủ lực phép & Khóa HP', en: 'Mage & HP Block' } },
      backBot: { heroId: 'medusa', role: { vi: 'Hóa đá & Khóa hồi Nộ địch', en: 'Petrify & Energy Block' } },
      midTop: { heroId: 'kryos-sinmara', role: { vi: 'Giảm vĩnh viễn -50% Giáp địch', en: '-50% Permanent DEF Shred' } },
      midBot: { heroId: 'skuld-norns', role: { vi: 'Đấu sĩ giảm cost Ult Astral', en: 'Astral Carry & Ult Discount' } },
      front: { heroId: 'noctis-tokinibara', role: { vi: 'Sát thủ lao tuyến giữa', en: 'Dive Carry' } },
    },
    summary: {
      vi: 'Khung 5/5 Astral Time Pause (+400 Agility, hồi 30% máu mất, chênh lệch +100/-100 Energy) kết hợp -50% DEF vĩnh viễn từ Kryos Sinmara.',
      en: 'Full 5/5 Astral Time Pause core paired with Kryos Sinmara permanent -50% DEF shred.',
    },
    substitutes: [{ replaceHeroId: 'aeltara', alternatives: ['infinia-crocell'] }],
  },
];
