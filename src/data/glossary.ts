import type { GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'sv',
    term: 'SV20 / SV30 / SV40',
    aliases: ['Soul Vessel', 'SV30', 'SV40', 'Thánh Khí'],
    category: 'growth',
    title: {
      vi: 'Soul Vessel (SV) — Vũ khí linh hồn',
      en: 'Soul Vessel (SV) — Signature Weapon',
    },
    summary: {
      vi: 'Hệ thống nâng cấp vũ khí riêng mở khóa ở 9★. Tướng thường tối đa SV30; tướng Order, Chaos, Astral và UR nâng được lên SV40.',
      en: 'Signature hero weapon unlocked at 9★. Normal SSRs cap at SV30; Order, Chaos, Astral, and UR heroes scale up to SV40.',
    },
    tip: {
      vi: 'Mốc SV20 và SV30 thường thay đổi hoàn toàn sức mạnh kỹ năng. Đừng dàn trải tài nguyên đỏ — ưu tiên SV30 cho chủ lực và Angela trước.',
      en: 'SV20 and SV30 are major power spikes. Focus red Soul Meteors on Angela and core carries first.',
    },
  },
  {
    id: 'orlay',
    term: 'O3 / O6 / O9 (Orlay)',
    aliases: ['Orlay', 'O9', 'O3', 'O6', 'Thẻ Orlay'],
    category: 'growth',
    title: {
      vi: 'Thẻ Orlay (Orlay Cards)',
      en: 'Orlay Cards (O3 / O6 / O9)',
    },
    summary: {
      vi: 'Mở khóa ở Thức tỉnh 0★ (A0). Mỗi tướng lắp tối đa 9 thẻ Orlay độc quyền, mở kỹ năng mới ở mốc 3 thẻ (O3), 6 thẻ (O6) và 9 thẻ (O9).',
      en: 'Unlocked at Awakened (A0). Heroes equip up to 9 exclusive cards with passive skill upgrades at 3, 6, and 9 cards.',
    },
    tip: {
      vi: 'Một số tướng chỉ thực sự "lột xác" ở O9 (ví dụ Akashic, Angela, Aeon Rista, Gord trong Minos Trial).',
      en: 'Several heroes spike dramatically at O9 (e.g., Angela, Akashic, Aeon Rista, Gord).',
    },
  },
  {
    id: 'glory',
    term: 'G8 (Glory Gems)',
    aliases: ['Glory Gems', 'G8', 'Ngọc Vinh Quang'],
    category: 'growth',
    title: {
      vi: 'Ngọc Vinh Quang (Glory Gems)',
      en: 'Glory Gems (G8)',
    },
    summary: {
      vi: 'Mở khóa ở A2. Gồm 8 ô ngọc (G8 là tối đa). Mang lại chỉ số tốc độ (Agility), công/thủ và kỹ năng phụ riêng cho từng tướng.',
      en: 'Unlocked at A2 with up to 8 gem slots (G8 max). Grants vital Agility, stats, and exclusive passive perks.',
    },
    tip: {
      vi: 'Với PvP hoặc Boss, ưu tiên đủ G8 cho các chủ lực như Singularity Lunox, Skuld Norns, Heartcore Angela.',
      en: 'For PvP and Boss carries like Singularity Lunox or Skuld Norns, G8 is high priority.',
    },
  },
  {
    id: 'awakening',
    term: 'A0 / A2 / A3 / A8',
    aliases: ['Awakened', 'A0', 'A3', 'A8', 'Thức tỉnh'],
    category: 'growth',
    title: {
      vi: 'Cấp Thức Tỉnh (Awakened Star)',
      en: 'Awakened Tiers (A0–A8)',
    },
    summary: {
      vi: 'Sau 10★ (5★ đỏ) là A0 (sao trắng/bạch kim), nâng tối đa lên A8. A0 mở Orlay; A2 mở Glory Gems; A3 mở trang bị Thú cưng Eidolon.',
      en: 'After 10★ comes Awakened (A0) up to A8. A0 unlocks Orlay, A2 unlocks Glory Gems, and A3 unlocks Pet/Eidolon equipping.',
    },
    tip: {
      vi: 'Dừng quay tướng O/C/A hoặc UR ở A3 là điểm ngọt (sweet spot) cho người chơi F2P/Mid vì đã mở khóa đủ Orlay, Glory và Pet.',
      en: 'A3 is the best F2P/Mid stopping point for O/C/A and UR heroes since all major systems unlock by A3.',
    },
  },
  {
    id: 'ur',
    term: 'UR (Ultra Rare)',
    aliases: ['UR', 'Ultra Rare'],
    category: 'growth',
    title: {
      vi: 'Phẩm chất UR (Ultra Rare)',
      en: 'UR Rarity (Ultra Rare)',
    },
    summary: {
      vi: 'Bậc hiếm cao nhất game. Mỗi tướng UR sở hữu kỹ năng thứ 5 là Lãnh địa (Realm) và chỉ số vượt trội. Lấy chủ yếu qua Eternal Oath hoặc sự kiện UR.',
      en: 'Highest hero rarity featuring a 5th Realm skill and higher stat ceilings, obtained via Eternal Oath or UR events.',
    },
    tip: {
      vi: 'Một số UR hỗ trợ như Aeon Rista hay Heartcore Angela có thể dùng sớm từ 1–3★ đỏ trong Boss/Campaign.',
      en: 'Support URs like Aeon Rista or Heartcore Angela work well even at low red stars in PvE.',
    },
  },
  {
    id: 'oca',
    term: 'O/C/A (Order / Chaos / Astral)',
    aliases: ['Order', 'Chaos', 'Astral', 'O/C/A'],
    category: 'summon',
    title: {
      vi: '3 Hệ Đặc Biệt: Order / Chaos / Astral',
      en: 'Order / Chaos / Astral Factions',
    },
    summary: {
      vi: '3 hệ tướng hiếm có cộng hưởng riêng và chi phí quay cao hơn 5 hệ cơ bản (Elemental, Tech, Martial, Light, Dark).',
      en: 'Premium factions with unique resonance mechanics and higher summon costs than the 5 elemental/standard factions.',
    },
  },
  {
    id: 'hybrid',
    term: 'Hybrid (Tướng Lai)',
    aliases: ['Hybrid', 'Lai 2 hệ'],
    category: 'combat',
    title: {
      vi: 'Tướng Lai 2 Hệ (Hybrid)',
      en: 'Dual-Faction Hybrid Hero',
    },
    summary: {
      vi: 'Tướng mang 2 hệ cùng lúc (VD: Elemental/Tech như Arcus Miya hoặc Order/Astral như Infinia Crocell), giúp đi được cả 2 Tháp Hệ và dễ kích Cộng hưởng.',
      en: 'Heroes belonging to two factions simultaneously, usable in both faction towers and flexible for resonance.',
    },
  },
  {
    id: 'primal',
    term: 'Primal Chaos / Primal Order',
    aliases: ['Primal', 'Primal Chaos', 'Primal Order'],
    category: 'combat',
    title: {
      vi: 'Hệ Cộng Hưởng Primal (UR)',
      en: 'Primal Chaos & Primal Order Resonance',
    },
    summary: {
      vi: 'Kỹ năng Lãnh địa độc quyền của Aeon Rista (Primal Chaos) và Wistful Feng (Primal Order) khi đạt A0+, buff cực mạnh cho toàn đội cùng hệ.',
      en: 'Exclusive A0+ Realm mechanics on Aeon Rista (Primal Chaos) and Wistful Feng (Primal Order) scaling with same-faction allies.',
    },
  },
  {
    id: 'legion',
    term: 'Legion Skill (Kỹ năng ngoài sân)',
    aliases: ['Legion', 'Legion PvE'],
    category: 'combat',
    title: {
      vi: 'Kỹ năng Legion (UR Off-field)',
      en: 'Legion Skill (Off-Field Passive)',
    },
    summary: {
      vi: 'Đặc quyền của Kryos Sinmara và Empyrean Ingrid: chỉ cần sở hữu ở mốc Thức tỉnh (A0+) là buff tự động có hiệu lực ở mọi trận PvE kể cả không ra sân.',
      en: 'Exclusive passive on Kryos Sinmara and Empyrean Ingrid that applies PvE bonuses globally even when not deployed.',
    },
  },
  {
    id: 'time_pause',
    term: 'Time Pause (Ngưng Đọng Thời Gian)',
    aliases: ['Astral', 'Time Pause'],
    category: 'combat',
    title: {
      vi: 'Cộng Hưởng Astral — Time Pause',
      en: 'Astral Resonance — Time Pause',
    },
    summary: {
      vi: 'Cứ mỗi 15 giây (lần đầu ở giây thứ 8), thời gian đóng băng 3 giây: chỉ tướng Astral được hành động và miễn khống chế.',
      en: 'Every 15s (first at 8s), freezes battle for 3s where only Astral units act with CC immunity.',
    },
  },
  {
    id: 'energy_battery',
    term: 'Energy Battery (Sạc Pin / Bơm Nộ)',
    aliases: ['Battery', 'Bơm nộ', 'Sạc nộ'],
    category: 'combat',
    title: {
      vi: 'Tướng Sạc Năng Lượng (Energy Battery)',
      en: 'Energy Battery',
    },
    summary: {
      vi: 'Tướng chuyên bơm Energy cho chủ lực để tung Ultimate sớm và liên hoàn (như Angela, Rista, Aeon Rista, Florence, Akashic).',
      en: 'Heroes dedicated to feeding Energy to carries for rapid Ultimate cycling (Angela, Rista, Florence, etc.).',
    },
  },
  {
    id: 'cc_cleanse',
    term: 'CC & Cleanse (Khống chế & Giải)',
    aliases: ['CC', 'Cleanse', 'Giải hiệu ứng'],
    category: 'combat',
    title: {
      vi: 'Khống chế (CC) & Giải hiệu ứng (Cleanse)',
      en: 'Crowd Control (CC) & Cleanse',
    },
    summary: {
      vi: 'CC gồm Choáng, Mê hoặc, Câm lặng, Ngủ, Đóng băng. Cleanse giúp xóa CC đang dính trên đồng đội; CC Immunity giúp chặn trước khi dính.',
      en: 'CC includes Stun, Charm, Silence, Sleep, Freeze. Cleanse removes active debuffs while CC Immunity prevents them.',
    },
  },
  {
    id: 'death_immunity',
    term: 'Death Immunity (Chống sốc chết / Bất tử)',
    aliases: ['Undying', 'Lifesaver', 'Bất tử'],
    category: 'combat',
    title: {
      vi: 'Bất tử tạm thời (Death Immunity)',
      en: 'Death Immunity / Lifesaver',
    },
    summary: {
      vi: 'Bảo vệ tướng khỏi đòn kết liễu ở ngưỡng 1 HP (như Miracle Clara, Akashic, Eos Silvanna, Agnes). Rất quan trọng ở Campaign chênh lực chiến lớn.',
      en: 'Prevents lethal hits so allies survive at 1 HP — vital at high Campaign power deficits.',
    },
  },
  {
    id: 'hp_block',
    term: 'HP Block / Anti-Heal (Khóa máu)',
    aliases: ['Anti-Heal', 'HP Block', 'Khóa máu'],
    category: 'combat',
    title: {
      vi: 'Giảm hồi máu & Khóa trần HP',
      en: 'Anti-Heal & HP Block',
    },
    summary: {
      vi: 'Cắt khả năng hồi máu của địch hoặc khóa vĩnh viễn thanh máu tối đa chúng có thể hồi (đặc sản của Aeon Rista, Everblight Shah Torre, Pharsa).',
      en: 'Cuts healing received or locks enemy Max HP ceiling to break sustain-heavy teams.',
    },
  },
  {
    id: 'fodder',
    term: 'Fodder (Phôi nâng sao)',
    aliases: ['Phôi', 'SR', 'Food'],
    category: 'growth',
    title: {
      vi: 'Tướng Phôi (Fodder SR / R)',
      en: 'Fodder (Star-Up Material)',
    },
    summary: {
      vi: 'Các tướng bậc R và SR dùng làm nguyên liệu nâng sao cho tướng SSR 5 hệ cơ bản. Không bao giờ dùng tướng SSR xịn làm phôi!',
      en: 'R and SR heroes used strictly as star-up material for core SSRs. Never feed real SSR heroes as fodder!',
    },
  },
  {
    id: 'oath',
    term: 'Sacred Oath & Eternal Oath',
    aliases: ['Sacred Oath', 'Eternal Oath', 'Sacred Scroll'],
    category: 'summon',
    title: {
      vi: 'Vòng quay Sacred Oath & Eternal Oath',
      en: 'Sacred Oath & Eternal Oath',
    },
    summary: {
      vi: 'Sacred Oath dùng cuộn vàng hoặc 5000 Kim cương để chọn quay tướng O/C/A. Eternal Oath dùng quay tướng UR (tốn cuộn Eternal).',
      en: 'Sacred Oath targets O/C/A heroes (Scrolls or 5,000 Diamonds/10-pull); Eternal Oath targets UR heroes.',
    },
    tip: {
      vi: 'Không tiêu Kim cương trực tiếp vào Sacred Oath khi chưa xong tướng thường cơ bản — hãy tích Sacred Scroll từ Tháp & Sự kiện.',
      en: 'Save Sacred Scrolls from Towers and Events rather than spending raw Diamonds early on.',
    },
  },
  {
    id: 'world_tree',
    term: 'World Tree (Cây Thế Giới)',
    aliases: ['World Tree', 'Soul Link'],
    category: 'growth',
    title: {
      vi: 'Cây Thế Giới (World Tree Resonance)',
      en: 'World Tree & Soul Link',
    },
    summary: {
      vi: 'Cho phép liên kết tướng hệ thường thành Wildcard giống hệ Order để dễ kích Cộng hưởng 5 hệ và cộng thêm +2% HP/ATK mỗi tướng O/C liên kết.',
      en: 'Links basic-faction heroes as Order wildcards for Resonance and grants +2% global HP/ATK per linked O/C hero.',
    },
  },
  {
    id: 'minos',
    term: 'Minos Trial (4 Bản Đồ)',
    aliases: ['Minos', 'Minos Trial'],
    category: 'modes',
    title: {
      vi: 'Thử Thách Minos (Minos Trial)',
      en: 'Minos Trial (4 Maps)',
    },
    summary: {
      vi: 'Chế độ đua điểm gồm 4 ải liên tiếp (Dunescape, Parched Waters, Sands of Ordeal, Trial 4). Mỗi tướng chỉ được dùng tối đa 1 lần trên cả 4 ải.',
      en: 'Four-map scoring gauntlet where each hero can only be deployed once across all four trials.',
    },
  },
  {
    id: 'apocalypse',
    term: 'Apocalypse Dawn (Bình Minh Tận Thế)',
    aliases: ['Apocalypse', 'Nightfall Temptress'],
    category: 'modes',
    title: {
      vi: 'Bình Minh Tận Thế (Apocalypse Dawn)',
      en: 'Apocalypse Dawn',
    },
    summary: {
      vi: 'Chế độ Boss theo mùa yêu cầu sống sót qua đòn dồn sát thương cực mạnh (thường dùng Zhask, Florence, Rista/Aeon Rista, Feng, Nana/SLunox).',
      en: 'Seasonal boss mode requiring burst-soaking summons/revives and sustained scaling (Zhask, Florence, Feng, Rista).',
    },
  },
  {
    id: 'eidolon',
    term: 'Eidolon & Infusion (Thú cưng)',
    aliases: ['Pet', 'Eidolon', 'Infusion', 'Ninetails', 'Griffin', 'Stag'],
    category: 'growth',
    title: {
      vi: 'Thú cưng Eidolon & Dung hợp (Infusion)',
      en: 'Pet Eidolons & Infusion',
    },
    summary: {
      vi: 'Mở ở Campaign 54-45 (yêu cầu tướng A3). 3 Pet Legendary chính (Griffin, Ninetails, Stag) nên được dung hợp (Infuse) với Pet Epic tương ứng (Moonwolf, Ferret, Sandram).',
      en: 'Unlocks at 54-45 for A3 heroes. Infuse Legendary Pets (Griffin/Ninetails/Stag) with matching Epics (Moonwolf/Ferret/Sandram).',
    },
  },
];
