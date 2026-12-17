import type { Lang, LocalizedText, AppTab, Faction, HeroClass, EquipType, MechanicCategory } from '../types';

export function loc(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export const FACTION_LABELS: Record<Faction, LocalizedText> = {
  Elemental: { vi: 'Nguyên tố (Elemental)', en: 'Elemental' },
  Tech: { vi: 'Công nghệ (Tech)', en: 'Tech' },
  Martial: { vi: 'Võ thuật (Martial)', en: 'Martial' },
  Light: { vi: 'Ánh sáng (Light)', en: 'Light' },
  Dark: { vi: 'Bóng tối (Dark)', en: 'Dark' },
  Order: { vi: 'Trật tự (Order)', en: 'Order' },
  Chaos: { vi: 'Hỗn mang (Chaos)', en: 'Chaos' },
  Astral: { vi: 'Tinh tú (Astral)', en: 'Astral' },
};

export const FACTION_SHORT: Record<Faction, LocalizedText> = {
  Elemental: { vi: 'Elemental', en: 'Elemental' },
  Tech: { vi: 'Tech', en: 'Tech' },
  Martial: { vi: 'Martial', en: 'Martial' },
  Light: { vi: 'Light', en: 'Light' },
  Dark: { vi: 'Dark', en: 'Dark' },
  Order: { vi: 'Order', en: 'Order' },
  Chaos: { vi: 'Chaos', en: 'Chaos' },
  Astral: { vi: 'Astral', en: 'Astral' },
};

export const CLASS_LABELS: Record<HeroClass, LocalizedText> = {
  Tank: { vi: 'Đỡ đòn (Tank)', en: 'Tank' },
  Fighter: { vi: 'Đấu sĩ (Fighter)', en: 'Fighter' },
  Mage: { vi: 'Pháp sư (Mage)', en: 'Mage' },
  Marksman: { vi: 'Xạ thủ (Marksman)', en: 'Marksman' },
  Support: { vi: 'Hỗ trợ (Support)', en: 'Support' },
};

export const EQUIP_LABELS: Record<EquipType, LocalizedText> = {
  Heavy: { vi: 'Giáp Nặng', en: 'Heavy' },
  Medium: { vi: 'Giáp Vừa', en: 'Medium' },
  Light: { vi: 'Giáp Nhẹ', en: 'Light' },
};

export const MECHANIC_CATEGORY_LABELS: Record<MechanicCategory, LocalizedText> = {
  control: { vi: 'Khống chế (Control)', en: 'Control' },
  survival: { vi: 'Sinh tồn (Survival)', en: 'Survival' },
  energy: { vi: 'Năng lượng & Nhịp độ', en: 'Energy & Tempo' },
  damage: { vi: 'Sát thương & Mục tiêu', en: 'Damage & Targeting' },
  utility: { vi: 'Buff & Đa dụng', en: 'Buffs & Utility' },
};

export const TAB_LABELS: Record<AppTab, LocalizedText> = {
  heroes: { vi: 'Tướng & Kỹ năng', en: 'Heroes & Skills' },
  mechanics: { vi: 'Theo Cơ chế', en: 'By Mechanic' },
  meta: { vi: 'Đội hình Meta', en: 'Meta Teams' },
  builder: { vi: 'Xếp Đội hình', en: 'Team Builder' },
  my_heroes: { vi: 'Tướng của tôi', en: 'My Heroes' },
  artifacts: { vi: 'Bảo vật & Thú cưng', en: 'Artifacts & Pets' },
  compare: { vi: 'So sánh tướng', en: 'Hero Compare' },
  calculator: { vi: 'Tính tài nguyên', en: 'Calculator' },
};

export const UI_TEXT = {
  brandTitle: { vi: 'MLA Codex VN', en: 'MLA Codex VN' },
  brandSub: {
    vi: 'Cẩm nang Tướng, Kỹ năng & Đội hình Meta Mobile Legends: Adventure',
    en: 'Heroes, Skills & Meta Formations Guide for Mobile Legends: Adventure',
  },
  glossaryBtn: { vi: 'Thuật ngữ MLA', en: 'MLA Glossary' },
  compareBtn: { vi: 'So sánh', en: 'Compare' },
  themeDark: { vi: 'Chế độ Tối', en: 'Dark Mode' },
  themeLight: { vi: 'Chế độ Sáng', en: 'Light Mode' },
  langSwitchAria: { vi: 'Chuyển đổi ngôn ngữ Tiếng Việt / Tiếng Anh', en: 'Switch language Vietnamese / English' },
  navAria: { vi: 'Điều hướng chuyên mục chính', en: 'Primary sections navigation' },
  searchHeroPlaceholder: {
    vi: 'Tìm tướng, tên kỹ năng hoặc hiệu ứng (VD: Angela, ngủ, khiên, năng lượng, bất tử, hồi sinh...)',
    en: 'Search hero, skill name or effect (e.g. Angela, sleep, shield, energy, death immunity, revive...)',
  },
  pveTier: { vi: 'Tier PvE', en: 'PvE Tier' },
  pvpTier: { vi: 'Tier PvP', en: 'PvP Tier' },
  sortLabel: { vi: 'Sắp xếp:', en: 'Sort:' },
  sortTier: { vi: 'Tier (S+ trước)', en: 'Tier (S+ first)' },
  sortName: { vi: 'Tên (A–Z)', en: 'Name (A–Z)' },
  sortNewest: { vi: 'Mới nhất trước', en: 'Newest First' },
  sortRarity: { vi: 'Độ hiếm (UR → R)', en: 'Rarity (UR → R)' },
  myHeroesOnly: { vi: 'Chỉ tướng của tôi', en: 'My Heroes Only' },
  all: { vi: 'Tất cả', en: 'All' },
  filterTier: { vi: 'HẠNG TIER', en: 'TIER' },
  filterRarity: { vi: 'ĐỘ HIẾM', en: 'RARITY' },
  filterFaction: { vi: 'HỆ / PHE', en: 'FACTION' },
  filterClass: { vi: 'VAI TRÒ', en: 'CLASS' },
  filterEquip: { vi: 'TRANG BỊ', en: 'EQUIP TYPE' },
  newHeroOption: { vi: '? (Mới)', en: '? (New)' },
  fodderOption: { vi: 'Phôi (SR/R)', en: 'Fodder (SR/R)' },
  hybridsOption: { vi: 'Tướng Lai (Hybrid)', en: 'Hybrids' },
  primalOption: { vi: 'Primal (UR)', en: 'Primal (UR)' },
  legionOption: { vi: 'Legion Skill (UR)', en: 'Legion Skill (UR)' },
  filterByMechanics: { vi: 'Lọc theo Cơ chế Chiến đấu', en: 'Filter by Specific Mechanics' },
  activeCount: { vi: 'đang chọn', en: 'active' },
  matchAll: { vi: 'Khớp TẤT CẢ (AND)', en: 'Match ALL (AND)' },
  matchAny: { vi: 'Khớp BẤT KỲ (OR)', en: 'Match ANY (OR)' },
  resetFilters: { vi: 'Đặt lại bộ lọc', en: 'Reset filters' },
  showingHeroes: { vi: 'Đang hiển thị', en: 'Showing' },
  ofHeroes: { vi: 'tướng', en: 'heroes' },
  showingPveMode: { vi: 'xếp hạng PvE', en: 'showing PvE Tier' },
  showingPvpMode: { vi: 'xếp hạng PvP', en: 'showing PvP Tier' },
  markHero: { vi: 'Đánh dấu', en: 'Mark' },
  markedHero: { vi: 'Đã sở hữu', en: 'Marked' },
  addToBuilder: { vi: '+ Xếp team', en: '+ Builder' },
  inBuilder: { vi: 'Trong team', en: 'In Builder' },
  addCompare: { vi: 'So sánh', en: 'Compare' },
  noHeroesMatch: {
    vi: 'Không tìm thấy tướng nào khớp với bộ lọc hiện tại.',
    en: 'No heroes match your current filters.',
  },
  // Hero Modal
  dossierClose: { vi: 'Đóng hồ sơ tướng', en: 'Close hero dossier' },
  addHeroToBuilder: { vi: '+ Thêm vào Xếp Đội hình', en: '+ Add to Team Builder' },
  markInMyHeroes: { vi: 'Đánh dấu trong Tướng của tôi', en: 'Mark in My Heroes' },
  compareThisHero: { vi: 'Đưa vào So sánh tướng', en: 'Add to Hero Compare' },
  pveTierCard: { vi: 'TIER PVE (2026)', en: 'PVE TIER (2026)' },
  pvpTierCard: { vi: 'TIER PVP (HONOR ARENA)', en: 'PVP TIER (HONOR ARENA)' },
  investmentPriority: { vi: 'ƯU TIÊN ĐẦU TƯ', en: 'INVESTMENT PRIORITY' },
  recommendedArtifact: { vi: 'BẢO VẬT ĐỀ XUẤT', en: 'RECOMMENDED ARTIFACT' },
  recommendedPet: { vi: 'THÚ CƯNG (EIDOLON)', en: 'COMPANION (PET)' },
  teamRoles: { vi: 'VAI TRÒ ĐỘI HÌNH', en: 'TEAM ROLES' },
  detectedMechanics: { vi: 'CƠ CHẾ CHIẾN ĐẤU', en: 'DETECTED SKILL MECHANICS' },
  fullAbilities: { vi: 'Bộ Kỹ Năng Chi Tiết', en: 'Full Abilities' },
  svOrlayGloryTitle: { vi: 'Soul Vessel • Orlay • Glory Gems', en: 'Soul Vessel • Orlay • Glory Gems' },
  bestPartnersTitle: { vi: 'Đồng Đội Ăn Ý & Synergy', en: 'Best Partners & Synergies' },
  metaCompsWithHero: { vi: 'Đội Hình Meta Có Tướng Này', en: 'Meta Formations Featuring This Hero' },
  released: { vi: 'Ra mắt', en: 'Released' },
  // By Mechanic
  mechanicExplorerTitle: {
    vi: 'Tra Cứu Kỹ Năng Theo Cơ Chế Chiến Đấu',
    en: 'Skill Explorer by Combat Mechanic',
  },
  mechanicSearchPlaceholder: { vi: 'Tìm nhanh cơ chế...', en: 'Search mechanic...' },
  openDossier: { vi: 'Hồ sơ', en: 'Dossier' },
  // Meta Teams
  metaTeamsTitle: { vi: 'Đội Hình Meta & Combo Chuẩn 2026', en: 'Best Meta Formations & Combos (2026)' },
  prioritizeOwned: { vi: 'Ưu tiên đội hình tôi có', en: 'Prioritize teams I own' },
  ownedSlashFive: { vi: 'sở hữu', en: 'owned' },
  openInBuilder: { vi: 'Mở trong Xếp Đội hình →', en: 'Open in Team Builder →' },
  exportPng: { vi: 'Xuất ảnh PNG', en: 'Export PNG' },
  replaceLabel: { vi: 'Thay', en: 'Replace' },
  stageRuleLabel: { vi: 'Luật ải:', en: 'Stage Rule:' },
  manualTimingLabel: { vi: 'Canh Ult thủ công:', en: 'Manual Ult / Timing:' },
  // Team Builder
  builderTitle: { vi: 'Xếp Đội Hình Tương Tác (5 Vị Trí)', en: 'Interactive 5-Slot Team Builder' },
  saveTeam: { vi: 'Lưu đội hình', en: 'Save Team' },
  shareLink: { vi: 'Chia sẻ Link', en: 'Share Link' },
  clearTeam: { vi: 'Xóa đội hình', en: 'Clear Team' },
  teamNamePlaceholder: { vi: 'Tên đội hình (VD: Leo tháp Primal Chaos)...', en: 'Team name (e.g. Primal Chaos Push)...' },
  slotBack: { vi: 'HÀNG SAU (BACK)', en: 'BACK' },
  slotMid: { vi: 'HÀNG GIỮA (MID)', en: 'MID' },
  slotFront: { vi: 'TIỀN TUYẾN (FRONT)', en: 'FRONT' },
  addHeroSlot: { vi: '+ Chọn tướng', en: '+ Add Hero' },
  liveResonance: { vi: 'Cộng Hưởng Đội Hình (5 Hệ)', en: 'Live 5-System Resonance Evaluator' },
  tacticalAnalysis: { vi: 'Phân Tích Chiến Thuật Đội Hình', en: 'Tactical Team Analysis' },
  activeSynergies: { vi: 'Combo & Synergy Đang Kích Hoạt', en: 'Active Combos & Synergies' },
  mechanicsCovered: { vi: 'Cơ Chế Đội Hình Đang Có', en: 'Mechanics Covered by Squad' },
  savedTeamsTitle: { vi: 'Đội Hình Đã Lưu', en: 'My Saved Teams' },
  smartSuggestions: { vi: 'Gợi Ý Tướng Thông Minh', en: 'Smart Team Suggestions' },
  noSavedTeams: {
    vi: 'Chưa có đội hình nào được lưu. Xếp đủ tướng rồi bấm "Lưu đội hình" nhé!',
    en: 'No saved teams yet. Place heroes and click "Save Team"!',
  },
  loadTeam: { vi: 'Nạp', en: 'Load' },
  // My Heroes
  myHeroesTitle: { vi: 'Bộ Sưu Tập Tướng Của Tôi', en: 'My Owned Heroes Tracker' },
  exportBackup: { vi: 'Xuất Backup JSON', en: 'Export Backup' },
  importBackup: { vi: 'Nhập Backup JSON', en: 'Import Backup' },
  clearAllOwned: { vi: 'Xóa tất cả', en: 'Clear All' },
  ownedTotal: { vi: 'Tổng sở hữu', en: 'Total Owned' },
  // Compare
  compareTitle: { vi: 'So Sánh Hai Tướng Trực Tiếp', en: 'Side-by-Side Hero Comparison' },
  swapHeroes: { vi: 'Đổi vị trí', en: 'Swap' },
  sharedMechanics: { vi: 'Cơ chế chung', en: 'Shared Mechanics' },
  uniqueTo: { vi: 'Chỉ có ở', en: 'Unique to' },
  // Calculator
  calculatorTitle: { vi: 'Công Cụ Tính Tài Nguyên Nâng Cấp MLA', en: 'MLA Upgrade & Resource Calculator' },
  // Footer
  footerDisclaimer: {
    vi: 'Cẩm nang cộng đồng không chính thức (không trực thuộc Moonton) • Thuần frontend, không quảng cáo, không theo dõi, dữ liệu lưu ngay trên trình duyệt của bạn.',
    en: 'Unofficial community fan guide (not affiliated with Moonton) • 100% client-side, ad-free, tracker-free, stored locally in your browser.',
  },
} as const;
