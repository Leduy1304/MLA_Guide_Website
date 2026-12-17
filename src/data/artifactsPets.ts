import type { Artifact, AncientRelic, PetEidolon, ResonanceSystem, LocalizedText } from '../types';

export const ARTIFACTS: Artifact[] = [
  // Basic (6)
  {
    id: 'frost-monolith',
    name: { vi: 'Frost Monolith (Bia Băng)', en: 'Frost Monolith' },
    category: 'Basic',
    effect: {
      vi: 'Dưới 30% HP tạo Khiên 10–15% Max HP, Miễn khống chế 3s (Lv5), tăng DEF theo đồng minh sống & +40% Kháng Chí mạng ở giây 15 (10★).',
      en: 'Grants 10%–15% Max HP Shield below 30% HP, 3s CC Immunity (Lv5), +DEF per living ally & +40% Crit Res at 15s (10★).',
    },
    breakpoint: { vi: '5★ (Miễn CC 3s) • 10★ (+40% Kháng bạo)', en: 'Lv 5 (3s CC Imm.) • 10★ (+40% Crit Res)' },
    bestHeroIds: ['sentient-alina', 'sekhet', 'silvanna', 'edith', 'ruby'],
  },
  {
    id: 'horn-of-courage',
    name: { vi: 'Horn of Courage (Tù Và Dũng Khí)', en: 'Horn of Courage' },
    category: 'Basic',
    effect: {
      vi: 'Triệu hồi Light Elf hồi 30–45% ATK cho đồng minh, đánh mỗi 8s, phá giáp địch 3–4% (x3) và giảm 15 Agility của địch.',
      en: 'Summons Light Elf healing allies for 30–45% ATK, shreds enemy DEF (3–4% ×3), and lowers enemy Agility by 15.',
    },
    breakpoint: { vi: 'Dùng tốt ngay từ 5★; max cấp để tối đa hồi máu', en: 'Great early; max stars for peak heal & DEF shred' },
    bestHeroIds: ['angela', 'akashic', 'rista', 'aeon-rista', 'florence', 'estarith'],
  },
  {
    id: 'staff-of-aurora',
    name: { vi: 'Staff of Aurora (Trượng Cực Quang)', en: 'Staff of Aurora' },
    category: 'Basic',
    effect: {
      vi: 'Mỗi 2 đòn đánh thường bắn Chuỗi Cực Quang (60–120% ATK, +30% Crit Rate, cộng dồn sát thương 5 lần, +20% Hút máu).',
      en: 'Every 2 Basic Attacks fires Aurora Chain (60–120% ATK, +30% Crit Rate, stacking DMG up to 5×, +20% Lifesteal).',
    },
    breakpoint: { vi: '5★–10★ để tối ưu Minos Trial 1 & 2', en: '5★–10★ ideal for Minos Trial 1 & 2' },
    bestHeroIds: ['crocell', 'infinia-crocell', 'empyrean-ingrid', 'aeltara', 'pharsa'],
  },
  {
    id: 'potion-of-nature',
    name: { vi: 'Potion of Nature (Dược Phẩm Tự Nhiên)', en: 'Potion of Nature' },
    category: 'Basic',
    effect: {
      vi: '+80/+120 Energy khởi đầu, +100 Energy khi hạ gục trong 3s sau Ult, thêm sát thương lên mục tiêu <30% HP, +100 Agility 5s khi Ult đầu.',
      en: '+80/+120 starting Energy, +100 Energy on kill within 3s of Ult, bonus DMG vs <30% HP, +100 Agility for 5s on first Ult.',
    },
    breakpoint: { vi: 'Ưu tiên rất cao cho tướng cần Ult sớm (Lylia, Angela)', en: 'High priority for early-Ult heroes (Lylia, Angela)' },
    bestHeroIds: ['lylia', 'genesis-shar', 'angela', 'esmeralda'],
  },
  {
    id: 'dragon-jade',
    name: { vi: 'Dragon Jade (Long Ngọc)', en: 'Dragon Jade' },
    category: 'Basic',
    effect: {
      vi: '+1.5–2% ATK mỗi kỹ năng/đánh thường (tối đa 10 lần), +20% sát thương khi đủ tầng, +Crit Rate khi hạ gục.',
      en: '+1.5–2% ATK per skill/Basic Attack (up to 10×), +20% bonus DMG at max stacks, +Crit Rate on kills.',
    },
    breakpoint: { vi: 'Bảo vật Basic mạnh nhất đánh Guild Boss & Minos Trial', en: 'Best Basic Artifact for Guild Boss & Minos Trial' },
    bestHeroIds: ['skuld-norns', 'arcus-miya', 'wistful-feng', 'hel', 'feng', 'agnes'],
  },
  {
    id: 'bushido-machete',
    name: { vi: 'Bushido Machete (Đao Võ Sĩ Đạo)', en: 'Bushido Machete' },
    category: 'Basic',
    effect: {
      vi: 'Đòn đánh thường đánh cắp 1–2% ATK thành DEF (tối đa 5×) + 15% sát thương, +10% Hút máu <50% HP, chắc chắn Crit <40% HP.',
      en: 'Basic Attacks steal 1–2% ATK as DEF (5×) + 15% DMG, +10% Lifesteal <50% HP, guaranteed Crits <40% HP.',
    },
    breakpoint: { vi: 'Dùng tốt đầu-giữa game cho Xạ thủ đánh thường', en: 'Good early/mid for basic-attack Marksmen' },
    bestHeroIds: ['wanwan', 'arcus-miya'],
  },

  // Sacred (5)
  {
    id: 'lion-sword',
    name: { vi: 'Lion Sword (Kiếm Sư Tử)', en: 'Lion Sword' },
    category: 'Sacred',
    classRestriction: 'Fighter',
    effect: {
      vi: 'Tăng ATK cận chiến, HP và sức mạnh cộng dồn ở tuyến đầu cho Đấu sĩ.',
      en: 'Boosts melee ATK, HP, and prolonged frontline scaling for Fighters.',
    },
    breakpoint: { vi: '4★–5★ mở khóa toàn bộ nội tại', en: '4★–5★ unlocks full passive' },
    bestHeroIds: ['wistful-feng', 'skuld-norns', 'noctis-tokinibara', 'hel', 'feng', 'silvanna', 'eos-silvanna'],
  },
  {
    id: 'magic-codex',
    name: { vi: 'Magic Codex (Thư Tịch Ma Thuật)', en: 'Magic Codex' },
    category: 'Sacred',
    classRestriction: 'Mage',
    effect: {
      vi: 'Tăng Công Phép, sát thương kỹ năng và vòng lặp Ultimate — ưu tiên số 1 trong dòng Sacred.',
      en: 'Boosts Magic Power, skill damage, and Ultimate cycling — #1 Sacred Artifact priority.',
    },
    breakpoint: { vi: 'Ưu tiên nâng tối đa đầu tiên trong nhóm Sacred', en: 'Top Sacred upgrade priority' },
    bestHeroIds: ['infinia-crocell', 'everblight-shah-torre', 'heartcore-angela', 'aeltara', 'aeon-rista'],
  },
  {
    id: 'luna-bow',
    name: { vi: 'Luna Bow (Cung Mặt Trăng)', en: 'Luna Bow' },
    category: 'Sacred',
    classRestriction: 'Marksman',
    effect: {
      vi: 'Khuếch đại Chí mạng tầm xa, DPS và gây nhiễu Energy chiến thuật ở sao cao.',
      en: 'Amplifies ranged Crits, DPS, and tactical Energy disruption at higher stars.',
    },
    breakpoint: { vi: '3★–5★ rất mạnh cho Xạ thủ carry', en: '3★–5★ strong for carry Marksmen' },
    bestHeroIds: ['mecha-layla', 'agnes', 'kryos-sinmara', 'arcus-miya'],
  },
  {
    id: 'enchanted-scroll',
    name: { vi: 'Enchanted Scroll (Cuộn Giấy Ma Pháp)', en: 'Enchanted Scroll' },
    category: 'Sacred',
    classRestriction: 'Support',
    effect: {
      vi: 'Tăng hiệu quả hồi máu, tạo khiên và tốc độ hồi Energy — BiS cho hầu hết Support.',
      en: 'Boosts healing, shields, and Energy regen/tempo — BiS for nearly every Support.',
    },
    breakpoint: { vi: 'Cực kỳ đa dụng; ưu tiên hàng đầu cho Support', en: 'Top Support Sacred priority' },
    bestHeroIds: ['apexis-cluster', 'genesis-shar', 'singularity-lunox', 'estarith', 'beatrice', 'medusa', 'naiad-rafaela', 'akashic', 'angela'],
  },
  {
    id: 'aegis-shield',
    name: { vi: 'Aegis Shield (Khiên Aegis)', en: 'Aegis Shield' },
    category: 'Sacred',
    classRestriction: 'Tank',
    effect: {
      vi: 'Tăng Max HP, DEF và khả năng hấp thụ đòn dồn sát thương đầu trận.',
      en: 'Raises Max HP, DEF, and opening burst absorption.',
    },
    breakpoint: { vi: '3★+ dùng tốt cho mọi Tanker tuyến đầu', en: '3★+ solid for frontline Tanks' },
    bestHeroIds: ['sentient-alina', 'lionheart-sekhet', 'sekhet', 'edith', 'ruby'],
  },

  // Glory (9)
  {
    id: 'inquisition-scythe',
    name: { vi: 'Inquisition Scythe (Lưỡi Hái Thẩm Phán)', en: 'Inquisition Scythe' },
    category: 'Glory',
    classRestriction: 'Fighter',
    unlockInfo: { vi: 'Mirage Legends Hồi 6 (Campaign 56-20)', en: 'Mirage Legends Act 6 (Campaign 56-20)' },
    effect: { vi: 'Gia tăng áp lực cận chiến duy trì và khả năng kết liễu cho Đấu sĩ.', en: 'Sustained melee pressure and execution power.' },
    breakpoint: { vi: 'Mở ở Campaign 56-20', en: 'Unlocks at 56-20' },
    bestHeroIds: ['hel', 'wistful-feng', 'noctis-tokinibara', 'esmeralda', 'silvanna'],
  },
  {
    id: 'hawks-eye',
    name: { vi: "Hawk's Eye (Mắt Diều Hâu)", en: "Hawk's Eye" },
    category: 'Glory',
    classRestriction: 'Marksman',
    unlockInfo: { vi: 'Mirage Legends Hồi 7 (Campaign 57-20)', en: 'Mirage Legends Act 7 (Campaign 57-20)' },
    effect: { vi: 'Top 3 ưu tiên Glory: tăng Crit, Chính xác và dồn dame Xạ thủ cực mạnh đánh Boss/Minos.', en: 'Top-3 Glory priority: Crit, Accuracy, and raw ranged burst for Boss/Minos.' },
    breakpoint: { vi: 'Ưu tiên Top 3 dòng Glory', en: 'Top-3 Glory priority' },
    bestHeroIds: ['agnes', 'arcus-miya', 'apostae', 'ophina', 'mecha-layla'],
  },
  {
    id: 'oracles-song',
    name: { vi: "Oracle's Song (Khúc Ca Tiên Tri)", en: "Oracle's Song" },
    category: 'Glory',
    classRestriction: 'Support',
    unlockInfo: { vi: 'Mirage Legends Hồi 8 (Campaign 58-20)', en: 'Mirage Legends Act 8 (Campaign 58-20)' },
    effect: { vi: 'Glory đa năng số 1: khuếch đại sát thương toàn đội, giải hiệu ứng và buff hỗ trợ.', en: '#1 most versatile Glory Artifact: team DMG amp, utility, and decisive cleansing.' },
    breakpoint: { vi: 'Ưu tiên số 1 khi mở được Glory', en: '#1 Glory Artifact overall' },
    bestHeroIds: ['angela', 'akashic', 'rista', 'aeon-rista', 'apexis-cluster', 'genesis-shar', 'estarith'],
  },
  {
    id: 'titan-cuirass',
    name: { vi: 'Titan Cuirass (Giáp Titan)', en: 'Titan Cuirass' },
    category: 'Glory',
    classRestriction: 'Tank',
    unlockInfo: { vi: 'Mirage Legends Hồi 9 (Campaign 59-20)', en: 'Mirage Legends Act 9 (Campaign 59-20)' },
    effect: { vi: 'Tăng HP, DEF và giảm sát thương mở màn cho tuyến trước.', en: 'HP, DEF, and opening frontline mitigation.' },
    breakpoint: { vi: 'Mở ở Campaign 59-20', en: 'Unlocks at 59-20' },
    bestHeroIds: ['edith', 'sekhet', 'lionheart-sekhet', 'sentient-alina', 'ruby'],
  },
  {
    id: 'enigma-mark',
    name: { vi: 'Enigma Mark (Ấn Ký Bí Ẩn)', en: 'Enigma Mark' },
    category: 'Glory',
    classRestriction: 'Mage',
    unlockInfo: { vi: 'Mirage Legends Hồi 10 (Campaign 60-20)', en: 'Mirage Legends Act 10 (Campaign 60-20)' },
    effect: { vi: 'Top 3 ưu tiên Glory: tăng Công Phép, dồn sát thương kỹ năng và ép hàng sau.', en: 'Top-3 Glory priority: Magic Power, spell burst, and backline pressure.' },
    breakpoint: { vi: 'Ưu tiên Top 3 dòng Glory (Rất mạnh Minos Trial 1)', en: 'Top-3 Glory priority' },
    bestHeroIds: ['infinia-crocell', 'everblight-shah-torre', 'heartcore-angela', 'aeltara', 'ethereal-zhuxin', 'gord'],
  },
  {
    id: 'blaze-scale',
    name: { vi: 'Blaze Scale (Vảy Hỏa Long)', en: 'Blaze Scale' },
    category: 'Glory',
    classRestriction: 'Fighter',
    unlockInfo: { vi: 'Mirage Legends Hồi 11 (Campaign 61-20)', en: 'Mirage Legends Act 11 (Campaign 61-20)' },
    effect: { vi: 'Cắt ATK địch, gây Câm lặng trì hoãn Ult và gia cố Đấu sĩ tuyến trước.', en: 'Cuts enemy ATK, applies Silence to delay Ults, fortifies frontline Fighters.' },
    breakpoint: { vi: 'Mở ở Campaign 61-20', en: 'Unlocks at 61-20' },
    bestHeroIds: ['wistful-feng', 'feng', 'esmeralda', 'hel'],
  },
  {
    id: 'coronal-plume',
    name: { vi: 'Coronal Plume (Lông Vũ Nhật Thực)', en: 'Coronal Plume' },
    category: 'Glory',
    classRestriction: 'Marksman',
    unlockInfo: { vi: 'Mirage Legends Hồi 12 (Campaign 62-20)', en: 'Mirage Legends Act 12 (Campaign 62-20)' },
    effect: { vi: 'Tăng nhịp độ chiến đấu, Agility và sát thương cho Xạ thủ thứ 2.', en: 'Combat tempo, Agility, and secondary Carry Marksman utility.' },
    breakpoint: { vi: 'Mở ở Campaign 62-20', en: 'Unlocks at 62-20' },
    bestHeroIds: ['mecha-layla', 'ophina', 'kryos-sinmara', 'arcus-miya'],
  },
  {
    id: 'divine-essence',
    name: { vi: 'Divine Essence (Tinh Hoa Thần Thánh)', en: 'Divine Essence' },
    category: 'Glory',
    classRestriction: 'Support',
    unlockInfo: { vi: 'Mirage Legends Hồi 13 (Campaign 63-20)', en: 'Mirage Legends Act 13 (Campaign 63-20)' },
    effect: { vi: 'Khuếch đại hồi máu, lá chắn và độ bền trong các trận kéo dài.', en: 'Amplifies heals, shields, and team endurance in long fights.' },
    breakpoint: { vi: 'Mở ở Campaign 63-20', en: 'Unlocks at 63-20' },
    bestHeroIds: ['naiad-rafaela', 'miracle-clara', 'singularity-lunox', 'nana', 'florence'],
  },
  {
    id: 'libra-eternity',
    name: { vi: 'Libra of Eternity (Thiên Bình Vĩnh Hằng)', en: 'Libra of Eternity' },
    category: 'Glory',
    classRestriction: 'Tank',
    unlockInfo: { vi: 'Mirage Legends Hồi 14 (Campaign 64-20)', en: 'Mirage Legends Act 14 (Campaign 64-20)' },
    effect: { vi: 'Tăng sức chống chịu và giảm sát thương endgame cho Tanker.', en: 'Endgame Tank defensive scaling and mitigation.' },
    breakpoint: { vi: 'Mở ở Campaign 64-20', en: 'Unlocks at 64-20' },
    bestHeroIds: ['sentient-alina', 'lionheart-sekhet', 'sekhet', 'ruby'],
  },
];

export const ANCIENT_RELICS: AncientRelic[] = [
  {
    id: 'biophoton-reactor',
    name: { vi: 'Biophoton Reactor (Lò Phản Ứng Sinh Quang)', en: 'Biophoton Reactor' },
    type: 'Epic',
    energyCost: 1150,
    effect: {
      vi: 'Phóng to đồng minh sát thương cao nhất 10s (+40% ATK, +60 Fatal Strike, đánh thường gây 10% Max HP AoE; Max Lv phóng to 2 tướng). Lõi của Minos Trial 2 & Apocalypse.',
      en: 'Enlarges highest-DMG ally for 10s (+40% ATK, +60 Fatal Strike, Basics deal 10% Max HP AoE; Max Lv enlarges 2 heroes).',
    },
  },
  {
    id: 'life-form-6',
    name: { vi: 'Life Form 6 (Dạng Sống Số 6)', en: 'Life Form 6' },
    type: 'Epic',
    energyCost: 0,
    effect: {
      vi: 'Mỗi 10s tăng ATK toàn đội 1.6% mỗi 100 Energy (tối đa 3000), hấp thụ 30% Energy từ kỹ năng; Max Lv khởi đầu với 800 Energy. Cổ vật số 1 Guild Boss & Trial 1.',
      en: 'Every 10s boosts team ATK by 1.6% per 100 Energy (up to 3000), absorbing 30% of skill-gained Energy; Max Lv starts with 800 Energy.',
    },
  },
  {
    id: 'leviathans-head',
    name: { vi: "Leviathan's Head (Đầu Thủy Quái Leviathan)", en: "Leviathan's Head" },
    type: 'Epic',
    energyCost: 1100,
    effect: {
      vi: 'Trong 6s, đồng đội gây +20% sát thương + 15% Max HP mục tiêu; Max Lv cộng vĩnh viễn +5% Crit Rate (tối đa 10×). Lõi của Minos Trial 3.',
      en: 'For 6s, +20% ally DMG + 15% target Max HP bonus DMG; Max Lv permanently stacks +5% Crit Rate (up to 10×).',
    },
  },
  {
    id: 'arcana-ware',
    name: { vi: 'Arcana Ware', en: 'Arcana Ware' },
    type: 'Epic',
    energyCost: 1300,
    effect: {
      vi: 'Gây 14% Max HP sát thương 5 lần (tối đa 9 lần) lên mục tiêu ngẫu nhiên kèm tăng tốc hồi Energy trong 30s.',
      en: 'Deals 14% Max HP DMG 5× (up to 9×) to random targets with ramping Energy recovery over 30s.',
    },
  },
  {
    id: 'cosmic-spore',
    name: { vi: 'Cosmic Spore (Bào Tử Vũ Trụ)', en: 'Cosmic Spore' },
    type: 'Epic',
    energyCost: 1300,
    effect: {
      vi: 'Đóng băng kẻ địch nhiều Energy & ATK cao nhất (-50 Energy/s trong 3s); Max Lv xuyên Miễn khống chế.',
      en: 'Freezes highest-Energy & highest-ATK enemies (-50 Energy/s for 3s); Max Lv penetrates Control Immunity.',
    },
  },
  {
    id: 'dark-whisperer',
    name: { vi: 'Dark Whisperer', en: 'Dark Whisperer' },
    type: 'Epic',
    energyCost: 1450,
    effect: {
      vi: 'Tạo Khiên 25% HP trung bình + miễn nhiễm một đòn >10% Max HP trong 10s + 1300 Energy khởi đầu.',
      en: 'Grants 25% avg HP Shield + immunity to one hit >10% Max HP for 10s + 1300 Initial Energy.',
    },
  },
  {
    id: 'dimensional-ring',
    name: { vi: 'Dimensional Ring (Nhẫn Không Gian)', en: 'Dimensional Ring' },
    type: 'Epic',
    energyCost: 1350,
    effect: {
      vi: 'Lưu đày kẻ địch có Energy cao nhất trong 6s (xuyên hầu hết Miễn khống chế ở Max Lv).',
      en: 'Exiles highest-Energy enemy for 6s (ignores most CC Immunity at Max Lv).',
    },
  },
  {
    id: 'microcosmos',
    name: { vi: 'Microcosmos', en: 'Microcosmos' },
    type: 'Epic',
    energyCost: 1120,
    effect: {
      vi: 'Bơm +300 Energy + 3s Miễn khống chế (và Miễn chọn mục tiêu ở Max Lv) cho đồng đội ít Energy nhất.',
      en: 'Grants +300 Energy + 3s CC immunity (and Untargetable at Max Lv) to lowest-Energy ally.',
    },
  },
  // Unique Passive (6)
  {
    id: 'ancient-glory',
    name: { vi: 'Ancient Glory (Vinh Quang Cổ Đại)', en: 'Ancient Glory' },
    type: 'Unique',
    effect: { vi: 'Thắng Arena/Brawl/Glorious Road tăng vĩnh viễn Sát thương / Giảm thương PvP (tối đa 8%).', en: 'Arena/Brawl wins permanently grant PvP DMG Increase/Reduction (up to 8%).' },
  },
  {
    id: 'bloodstained-collar',
    name: { vi: 'Bloodstained Collar', en: 'Bloodstained Collar' },
    type: 'Unique',
    effect: { vi: 'Đánh Guild Boss / Shattered World tăng vĩnh viễn Khắc chế / Kháng Đánh Xa (tối đa 8%).', en: 'Guild Boss battles permanently grant Ranged Counter/Resistance (up to 8%).' },
  },
  {
    id: 'destiny-mantle',
    name: { vi: 'Destiny Mantle (Áo Choàng Định Mệnh)', en: 'Destiny Mantle' },
    type: 'Unique',
    effect: { vi: 'Tích lũy thời gian Chiến dịch / Instant Rewards tăng vĩnh viễn Crit DMG & Giảm Crit DMG (tối đa 10%).', en: 'Campaign time permanently grants Crit DMG & Crit DMG Reduction (up to 10%).' },
  },
  {
    id: 'weird-lucky-coin',
    name: { vi: 'Weird Lucky Coin (Đồng Xu May Mắn)', en: 'Weird Lucky Coin' },
    type: 'Unique',
    effect: { vi: 'Mở rương 140 điểm năng động hàng ngày tăng Khắc chế / Kháng Cận Chiến (tối đa 8%).', en: 'Daily 140 Activity Chests permanently grant Melee Counter/Resistance (up to 8%).' },
  },
];

export const PETS_EIDOLONS: PetEidolon[] = [
  {
    id: 'griffin',
    name: { vi: 'Griffin (Điểu Sư)', en: 'Griffin' },
    rarity: 'Legendary',
    role: { vi: 'Thú cưng Chủ lực Sát thương', en: 'Legendary DPS Pet' },
    infuseWith: 'Moonwolf',
    effect: {
      vi: 'Gây sát thương ATK + % Max HP cực lớn và Giảm thương (Mythic mở Riveting Bolt). Dung hợp với Moonwolf.',
      en: 'Heavy ATK & % Max HP burst + DMG reduction (Mythic: Riveting Bolt). Infuse with Moonwolf.',
    },
    bestHeroIds: ['skuld-norns', 'wistful-feng', 'infinia-crocell', 'everblight-shah-torre', 'agnes', 'arcus-miya'],
  },
  {
    id: 'ninetails',
    name: { vi: 'Ninetails (Cửu Vĩ Hồ)', en: 'Ninetails' },
    rarity: 'Legendary',
    role: { vi: 'Thú cưng Hỗ trợ Sạc Nộ', en: 'Legendary Support Pet' },
    infuseWith: 'Ferret',
    effect: {
      vi: 'Tăng tốc độ hồi Energy siêu nhanh và buff toàn đội (cho Support Ult không gây dame). Dung hợp với Ferret.',
      en: 'Rapid Energy acceleration & team utility for non-damaging Ult supports. Infuse with Ferret.',
    },
    bestHeroIds: ['akashic', 'angela', 'singularity-lunox', 'aeon-rista', 'estarith', 'florence', 'genesis-shar'],
  },
  {
    id: 'stag',
    name: { vi: 'Stag (Thần Lộc)', en: 'Stag' },
    rarity: 'Legendary',
    role: { vi: 'Thú cưng Đỡ đòn / Tanker', en: 'Legendary Tank Pet' },
    infuseWith: 'Sandram',
    effect: {
      vi: 'Giảm sát thương nhận vào cho bản thân/đồng minh gần và tăng Energy khi chịu đòn; mở khóa buff Tăng ST toàn cầu. Dung hợp với Sandram.',
      en: 'Reduces damage taken for holder/nearby allies + boosts damage-taken energy. Infuse with Sandram.',
    },
    bestHeroIds: ['sentient-alina', 'lionheart-sekhet', 'sekhet', 'eos-silvanna', 'edith'],
  },
  {
    id: 'moonwolf',
    name: { vi: 'Moonwolf (Sói Trăng)', en: 'Moonwolf' },
    rarity: 'Epic',
    role: { vi: 'Dung hợp cho Griffin / DPS phụ', en: 'Epic DPS / Griffin Infusion' },
    effect: {
      vi: 'Nguyên liệu dung hợp (Infusion) cho Griffin; ưu tiên tấn công địch ATK cao/HP thấp và thưởng sát thương PvP.',
      en: 'Infusion fodder for Griffin; priority-targets highest-ATK/lowest-HP enemies + PvP DMG bonus.',
    },
    bestHeroIds: ['mecha-layla', 'crocell', 'agnes', 'pharsa'],
  },
  {
    id: 'ferret',
    name: { vi: 'Ferret (Chồn Sương)', en: 'Ferret' },
    rarity: 'Epic',
    role: { vi: 'Dung hợp cho Ninetails / Healer', en: 'Epic Support / Ninetails Infusion' },
    effect: {
      vi: 'Nguyên liệu dung hợp cho Ninetails; tăng Agility đầu trận & tăng mạnh hồi máu khi đồng minh <50% HP.',
      en: 'Infusion fodder for Ninetails; grants opening Agility & <50% HP healing amp.',
    },
    bestHeroIds: ['naiad-rafaela', 'miracle-clara', 'beatrice', 'medusa', 'stillframe-marcel'],
  },
  {
    id: 'sandram',
    name: { vi: 'Sandram (Cừu Sa Mạc)', en: 'Sandram' },
    rarity: 'Epic',
    role: { vi: 'Dung hợp cho Stag / Fighter', en: 'Epic Tank / Stag Infusion' },
    effect: {
      vi: 'Nguyên liệu dung hợp cho Stag; tạo Khiên và cộng % ATK khi còn giữ được lớp khiên.',
      en: 'Infusion fodder for Stag; generates a Shield and grants % ATK while shield holds.',
    },
    bestHeroIds: ['silvanna', 'esmeralda', 'ruby'],
  },
  {
    id: 'spiritcat',
    name: { vi: 'Spiritcat (Mèo Linh Hồn)', en: 'Spiritcat' },
    rarity: 'Elite',
    role: { vi: 'Thú cưng khởi đầu (Nâng cuối cùng)', en: 'Starter Placeholder (Upgrade Last)' },
    effect: {
      vi: 'Cung cấp chỉ số nền ban đầu và nội tại toàn cục ưu tiên thấp nhất trong thứ tự nâng cấp Eidolon.',
      en: 'Starter placeholder providing baseline stats + lowest-priority global Eidolon passives.',
    },
    bestHeroIds: ['angela', 'nana'],
  },
];

export const RESONANCE_SYSTEMS: ResonanceSystem[] = [
  {
    id: 'basic-world-tree',
    name: { vi: '1. Cộng Hưởng Hệ Cơ Bản (+ Cây Thế Giới)', en: '1. Basic Attribute Resonance (+ World Tree)' },
    trigger: {
      vi: 'Xếp 3, 4 hoặc 5 tướng cùng hệ. Tướng Order đóng vai trò Wildcard (tính chung với bất kỳ hệ nào).',
      en: 'Deploy 3, 4, or 5 matching factions. Order acts as a Wildcard for any basic faction.',
    },
    tiers: [
      { vi: '3 cùng hệ: +10% HP / +15% ATK', en: '3 same: +10% HP / +15% ATK' },
      { vi: '3 cùng hệ + 2 cùng hệ khác: +15% HP / +18% ATK', en: '3 + 2 pair: +15% HP / +18% ATK' },
      { vi: '4 cùng hệ: +20% HP / +20% ATK', en: '4 same: +20% HP / +20% ATK' },
      { vi: '5 cùng hệ: +25% HP / +25% ATK', en: '5 same: +25% HP / +25% ATK' },
      { vi: 'World Tree: Mỗi tướng O/C liên kết tặng thêm +2% HP / +2% ATK toàn cầu.', en: 'World Tree: Linked O/C heroes add +2% global HP / +2% ATK each.' },
    ],
  },
  {
    id: 'chaos-resonance',
    name: { vi: '2. Cộng Hưởng Hỗn Mang (Chaos Resonance)', en: '2. Chaos Resonance (Cumulative 1–5)' },
    trigger: {
      vi: 'Tính cộng dồn theo tổng số tướng mang hệ Chaos trong đội hình (bao gồm cả Hybrid Chaos).',
      en: 'Scales cumulatively with total Chaos heroes deployed (including Hybrids).',
    },
    tiers: [
      { vi: '1+ Chaos: +30% DEF toàn đội', en: '1+ Chaos: +30% team DEF' },
      { vi: '2+ Chaos: +25% Hồi Energy khi nhận sát thương', en: '2+ Chaos: +25% Energy Regen from damage taken' },
      { vi: '3+ Chaos: +15% Tỷ lệ Chí mạng (Crit Rate)', en: '3+ Chaos: +15% Crit Rate' },
      { vi: '4+ Chaos: +30% Sát thương Chí mạng (Crit DMG)', en: '4+ Chaos: +30% Crit DMG' },
      { vi: '5 Chaos: +25 Nhanh nhẹn (Agility)', en: '5 Chaos: +25 Agility' },
    ],
  },
  {
    id: 'astral-resonance',
    name: { vi: '3. Cộng Hưởng Tinh Tú (Astral — Time Pause)', en: '3. Astral Resonance — Time Pause (1–5)' },
    trigger: {
      vi: 'Kích hoạt theo tổng số tướng Astral trong đội hình (bao gồm Hybrid Astral).',
      en: 'Scales cumulatively with total Astral heroes in the squad.',
    },
    tiers: [
      { vi: '1+ Astral: Mỗi 15s (đầu ở 8s), dừng thời gian 3s chỉ tướng Astral hành động & miễn CC', en: '1+ Astral: Every 15s (first at 8s), 3s Time Pause where only Astrals act (CC immune)' },
      { vi: '2+ Astral: Tướng Astral nhận +30% ATK & +30% Crit Rate khi Time Pause', en: '2+ Astral: Astrals gain +30% ATK & +30% Crit Rate during pause' },
      { vi: '3+ Astral: Toàn đội hồi 20% lượng HP đã mất', en: '3+ Astral: All allies heal 20% lost HP' },
      { vi: '4+ Astral: Hồi máu tăng lên 30% HP đã mất & Astral nhận +400 Agility', en: '4+ Astral: Heal rises to 30% lost HP & Astrals gain +400 Agility' },
      { vi: '5 Astral: Toàn đội +100 Energy, toàn bộ địch bị -100 Energy', en: '5 Astral: Allies +100 Energy, enemies -100 Energy' },
    ],
  },
  {
    id: 'primal-chaos',
    name: { vi: '4. Primal Chaos — Cổng Hỗn Mang (Aeon Rista A0+)', en: '4. Primal Chaos — Chaos Gate (Aeon Rista, A0+)' },
    trigger: {
      vi: 'Yêu cầu có Aeon Rista đạt Thức tỉnh (A0+) trong đội hình.',
      en: 'Requires Awakened Aeon Rista (A0+) in the formation.',
    },
    tiers: [
      { vi: 'Mỗi vài giây mở Cổng Hỗn Mang hồi +300 Energy (8★ hồi +150) cho toàn bộ tướng Chaos.', en: 'Periodically summons Chaos Gate restoring +300 Energy (150 at 8★) to all Chaos allies.' },
      { vi: 'Mỗi 2 tướng Chaos tăng thêm tay cho Hầu Cận của Aeon Rista (tối đa 6 tay).', en: 'Servant gains extra arms per 2 Chaos allies (max 6).' },
      { vi: 'Ultimate của tướng Chaos nâng trần Khóa HP địch lên 30% Max HP.', en: 'Chaos Ultimates raise enemy HP Block cap to 30% Max HP.' },
    ],
  },
  {
    id: 'primal-order',
    name: { vi: '5. Primal Order — Hồi Âm Vĩnh Hằng (Wistful Feng A0+)', en: '5. Primal Order — Eternal Echo (Wistful Feng, A0+)' },
    trigger: {
      vi: 'Yêu cầu có Wistful Feng đạt Thức tỉnh (A0+) trong đội hình.',
      en: 'Requires Awakened Wistful Feng (A0+) in the formation.',
    },
    tiers: [
      { vi: 'Kích hoạt buff Dawn of Creation và khiên tỷ lệ theo số tướng Order.', en: 'Triggers Dawn of Creation buffs/shields scaling with Order count.' },
      { vi: 'Qua Karmic Domain: tướng Order có Khiên nhận +20% ATK và +100% Energy khi chịu đòn.', en: 'Shielded Order allies gain +20% ATK and +100% Energy Regen from damage taken.' },
    ],
  },
];

export const BUILD_PRIORITY_GUIDE_2026: { title: LocalizedText; items: LocalizedText[] } = {
  title: {
    vi: 'Lộ Trình Ưu Tiên Nuôi Tướng O/C/A & UR (Meta 2026)',
    en: '2026 O/C/A & UR Build Priority Roadmap',
  },
  items: [
    {
      vi: '1. Nền tảng Sacred Oath (SSR O/C/A): Akashic (A3) → Florence (A3) → Feng (A3) → Rista (1 bản 5★ sớm, sau lên A3) → Agnes / Estarith / Sekhet / Hel.',
      en: '1. Sacred Oath Core (O/C/A SSR): Akashic (A3) → Florence (A3) → Feng (A3) → Rista (5★ early, A3 later) → Agnes / Estarith / Sekhet / Hel.',
    },
    {
      vi: '2. Ưu tiên Eternal Oath (UR): Singularity Lunox → Aeon Rista → Heartcore Angela → Wistful Feng → Skuld Norns / Infinia Crocell → Sentient Alina.',
      en: '2. Eternal Oath Priority (UR): Singularity Lunox → Aeon Rista → Heartcore Angela → Wistful Feng → Skuld Norns / Infinia Crocell → Sentient Alina.',
    },
    {
      vi: '3. Mẹo Pet Eidolon: Mở khóa ở 54-45 (cần tướng A3). Nâng 3 Pet Legendary (Griffin, Ninetails, Stag) + 2 Epic cùng lúc trước, sau đó dung hợp (Infusion) với Moonwolf / Ferret / Sandram.',
      en: '3. Eidolon Pet Order: Unlocks at 54-45 (requires A3). Raise 3 Legendaries + 2 Epics together first, then Infuse with matching Epics; Spiritcat last.',
    },
  ],
};
