import type { MechanicDef, MechanicId } from '../types';

export const MECHANICS: MechanicDef[] = [
  // Control (10)
  {
    id: 'stun',
    category: 'control',
    name: { vi: 'Choáng (Stun)', en: 'Stun' },
    description: {
      vi: 'Vô hiệu hóa hoàn toàn hành động, di chuyển và dùng kỹ năng của mục tiêu trong thời gian ngắn.',
      en: 'Completely immobilizes target actions, movement, and skill casting for a short duration.',
    },
  },
  {
    id: 'charm',
    category: 'control',
    name: { vi: 'Mê hoặc (Charm)', en: 'Charm / Mind Control' },
    description: {
      vi: 'Khiến kẻ địch quay sang tấn công đồng đội của chính chúng.',
      en: 'Forces affected enemies to turn and attack their own allies.',
    },
  },
  {
    id: 'sleep',
    category: 'control',
    name: { vi: 'Ru ngủ (Sleep)', en: 'Sleep' },
    description: {
      vi: 'Đưa kẻ địch vào trạng thái ngủ không thể hành động; bị đánh thức khi nhận sát thương ngưỡng nhất định.',
      en: 'Puts enemies into an inactive slumber until awakened by damage thresholds.',
    },
  },
  {
    id: 'silence',
    category: 'control',
    name: { vi: 'Câm lặng (Silence)', en: 'Silence' },
    description: {
      vi: 'Ngăn kẻ địch tung Ultimate và kỹ năng chủ động, chỉ đánh thường được.',
      en: 'Prevents enemies from casting Ultimates and active skills, forcing basic attacks only.',
    },
  },
  {
    id: 'freeze',
    category: 'control',
    name: { vi: 'Đóng băng / Trói chân', en: 'Freeze / Immobilize' },
    description: {
      vi: 'Khóa di chuyển hoặc đóng băng toàn thân mục tiêu tại chỗ.',
      en: 'Locks enemy movement in place or freezes them solid.',
    },
  },
  {
    id: 'taunt',
    category: 'control',
    name: { vi: 'Khiêu khích (Taunt)', en: 'Taunt' },
    description: {
      vi: 'Ép kẻ địch dồn đòn đánh thường và mục tiêu sang Tank để bảo vệ hàng sau.',
      en: 'Forces enemies to focus basic attacks and targeting onto the tank.',
    },
  },
  {
    id: 'knockback_pull',
    category: 'control',
    name: { vi: 'Hút / Đẩy lùi / Gom quái', en: 'Knockback / Pull / Group' },
    description: {
      vi: 'Kéo, đẩy lùi hoặc gom nhiều kẻ địch lại một điểm để tối ưu sát thương AoE.',
      en: 'Pulls, knocks back, or groups enemies together to maximize AoE damage.',
    },
  },
  {
    id: 'horrify',
    category: 'control',
    name: { vi: 'Hoảng sợ (Fear)', en: 'Horrify / Fear' },
    description: {
      vi: 'Khiến kẻ địch hoảng loạn bỏ chạy mất kiểm soát.',
      en: 'Causes enemies to flee in panic, unable to cast or attack.',
    },
  },
  {
    id: 'weaken_blind',
    category: 'control',
    name: { vi: 'Làm yếu / Mù (Blind)', en: 'Weaken / Blind / Disarm' },
    description: {
      vi: 'Giảm ATK, giảm chính xác hoặc tước vũ khí khiến đòn đánh của địch trượt.',
      en: 'Reduces enemy ATK, accuracy, or disarms basic attacks.',
    },
  },
  {
    id: 'banish',
    category: 'control',
    name: { vi: 'Lưu đày / Loại khỏi sàn đấu', en: 'Banish / Exile' },
    description: {
      vi: 'Đưa một mục tiêu ra khỏi chiến trường tạm thời (vẫn tính sống nhưng không thể tác động).',
      en: 'Temporarily removes a target from the battlefield.',
    },
  },

  // Survival (9)
  {
    id: 'heal',
    category: 'survival',
    name: { vi: 'Hồi máu (Heal)', en: 'Heal' },
    description: {
      vi: 'Khôi phục HP cho bản thân hoặc đồng đội theo % ATK hoặc % HP đã mất.',
      en: 'Restores HP to self or allies based on ATK or missing HP.',
    },
  },
  {
    id: 'shield',
    category: 'survival',
    name: { vi: 'Tạo Khiên (Shield)', en: 'Shield' },
    description: {
      vi: 'Tạo lớp lá chắn hấp thụ sát thương bảo vệ bản thân hoặc toàn đội.',
      en: 'Grants protective barriers that absorb incoming damage.',
    },
  },
  {
    id: 'death_immunity',
    category: 'survival',
    name: { vi: 'Bất tử / Chống sốc chết', en: 'Death Immunity / Undying' },
    description: {
      vi: 'Ngăn đồng đội bị hạ gục bởi đòn chí mạng hoặc giữ 1 HP trong vài giây.',
      en: 'Prevents lethal damage or preserves heroes at 1 HP for several seconds.',
    },
  },
  {
    id: 'revive',
    category: 'survival',
    name: { vi: 'Hồi sinh (Revive)', en: 'Revive / Resurrection' },
    description: {
      vi: 'Đưa đồng minh đã ngã xuống quay lại trận đấu.',
      en: 'Brings fallen allies back onto the battlefield.',
    },
  },
  {
    id: 'invincible',
    category: 'survival',
    name: { vi: 'Miễn chọn mục tiêu / Vô địch', en: 'Invincible / Untargetable' },
    description: {
      vi: 'Trở nên không thể bị chọn làm mục tiêu hoặc miễn nhiễm mọi sát thương trong lúc tung chiêu.',
      en: 'Becomes untargetable or immune to all damage during skill animations or states.',
    },
  },
  {
    id: 'cc_immunity',
    category: 'survival',
    name: { vi: 'Miễn khống chế (CC Immunity)', en: 'CC Immunity' },
    description: {
      vi: 'Kháng các hiệu ứng choáng, mê hoặc, câm lặng hoặc đóng băng.',
      en: 'Blocks incoming stun, charm, silence, and freeze effects.',
    },
  },
  {
    id: 'dmg_reduction',
    category: 'survival',
    name: { vi: 'Giảm sát thương (DMG Red.)', en: 'Damage Reduction' },
    description: {
      vi: 'Giảm trực tiếp % sát thương gánh chịu cho bản thân hoặc cả đội hình.',
      en: 'Directly lowers incoming damage taken by self or allies.',
    },
  },
  {
    id: 'lifesteal',
    category: 'survival',
    name: { vi: 'Hút máu (Lifesteal)', en: 'Lifesteal' },
    description: {
      vi: 'Chuyển hóa một phần sát thương gây ra thành HP hồi phục.',
      en: 'Converts a portion of dealt damage into self-healing.',
    },
  },
  {
    id: 'cleanse',
    category: 'survival',
    name: { vi: 'Giải hiệu ứng (Cleanse)', en: 'Cleanse / Purify' },
    description: {
      vi: 'Xóa bỏ các hiệu ứng bất lợi và khống chế đang dính trên đồng minh.',
      en: 'Removes debuffs and active control effects from allies.',
    },
  },

  // Energy & Tempo (4)
  {
    id: 'energy_battery',
    category: 'energy',
    name: { vi: 'Sạc Năng lượng đồng đội', en: 'Energy Battery (Allies)' },
    description: {
      vi: 'Bơm Energy giúp chủ lực hoặc toàn đội tung Ultimate nhanh và liên tục.',
      en: 'Supplies Energy to carries or allies for faster, repeated Ultimates.',
    },
  },
  {
    id: 'self_energy',
    category: 'energy',
    name: { vi: 'Tự hồi Năng lượng nhanh', en: 'Self Energy Boost' },
    description: {
      vi: 'Tăng tốc độ tích lũy Energy của bản thân khi đánh hoặc nhận đòn.',
      en: 'Accelerates own Energy gain on attacks, kills, or damage taken.',
    },
  },
  {
    id: 'energy_drain',
    category: 'energy',
    name: { vi: 'Hút / Khóa Năng lượng địch', en: 'Energy Drain / Block' },
    description: {
      vi: 'Đánh cắp Energy hoặc ngăn kẻ địch hồi Energy để trì hoãn Ult đối phương.',
      en: 'Steals or blocks enemy Energy regeneration to delay their Ultimates.',
    },
  },
  {
    id: 'speed_agility',
    category: 'energy',
    name: { vi: 'Tốc độ / Nhanh nhẹn (Agility)', en: 'Speed / Agility' },
    description: {
      vi: 'Tăng Agility / tốc đánh giúp ra chiêu đầu trận trước đối thủ.',
      en: 'Boosts Agility and attack speed to win opening skill priority.',
    },
  },

  // Damage & Targeting (6)
  {
    id: 'aoe',
    category: 'damage',
    name: { vi: 'Sát thương diện rộng (AoE)', en: 'Area Damage (AoE)' },
    description: {
      vi: 'Gây sát thương lên nhiều kẻ địch hoặc toàn bản đồ cùng lúc.',
      en: 'Deals damage to multiple enemies or the entire enemy squad at once.',
    },
  },
  {
    id: 'max_hp_dmg',
    category: 'damage',
    name: { vi: 'Sát thương theo % Max HP', en: '% Max HP Damage' },
    description: {
      vi: 'Gây sát thương tỷ lệ thuận với máu tối đa của địch — cực mạnh ở Chiến dịch chênh lực chiến.',
      en: 'Deals damage scaling with enemy Max HP — vital at high Campaign deficits.',
    },
  },
  {
    id: 'true_dmg',
    category: 'damage',
    name: { vi: 'Sát thương Chuẩn / Xuyên Giáp', en: 'True Damage / Ignore DEF' },
    description: {
      vi: 'Bỏ qua chỉ số phòng ngự (DEF) và giảm thương cơ bản của mục tiêu.',
      en: 'Bypasses target Defense and standard mitigation.',
    },
  },
  {
    id: 'backline_dive',
    category: 'damage',
    name: { vi: 'Nhảy / Ám sát hàng sau', en: 'Backline Dive / Leap' },
    description: {
      vi: 'Lao thẳng hoặc tấn công trực diện vào hàng sau nơi chứa Pháp sư/Hỗ trợ địch.',
      en: 'Leaps or targets directly into the enemy backline.',
    },
  },
  {
    id: 'execute',
    category: 'damage',
    name: { vi: 'Kết liễu mục tiêu thấp máu', en: 'Execute / Finisher' },
    description: {
      vi: 'Gây sát thương cộng thêm hoặc dứt điểm mục tiêu dưới ngưỡng HP thấp.',
      en: 'Deals bonus damage or finishes off low-HP targets.',
    },
  },
  {
    id: 'dot',
    category: 'damage',
    name: { vi: 'Sát thương duy trì (DoT)', en: 'Damage over Time (DoT)' },
    description: {
      vi: 'Rút máu đối phương liên tục mỗi giây qua thiêu đốt, độc hoặc nguyền rủa.',
      en: 'Applies continuous damage per second via burn, poison, or curses.',
    },
  },

  // Buffs & Utility (8)
  {
    id: 'team_buffs',
    category: 'utility',
    name: { vi: 'Tăng chỉ số toàn đội (Buff)', en: 'Team Buffs' },
    description: {
      vi: 'Cộng ATK, Crit, Haste hoặc chỉ số tổng cho đồng đội.',
      en: 'Grants ATK, Crit, Agility, or shared stats to allies.',
    },
  },
  {
    id: 'def_shred',
    category: 'utility',
    name: { vi: 'Phá giáp / Khuếch đại ST', en: 'Defense Shred / DMG Amp' },
    description: {
      vi: 'Giảm giáp địch hoặc tăng % sát thương địch phải nhận (rất mạnh đánh Boss).',
      en: 'Lowers enemy DEF or amplifies incoming damage taken (crucial for Bosses).',
    },
  },
  {
    id: 'anti_heal',
    category: 'utility',
    name: { vi: 'Giảm hồi máu / Khóa HP', en: 'Anti-Heal / HP Block' },
    description: {
      vi: 'Cắt khả năng hồi phục hoặc khóa trần HP tối đa của kẻ địch.',
      en: 'Reduces enemy healing received or caps their recoverable HP.',
    },
  },
  {
    id: 'shield_break',
    category: 'utility',
    name: { vi: 'Phá / Đánh cắp Khiên', en: 'Shield Break / Steal' },
    description: {
      vi: 'Xuyên qua, phá vỡ hoặc cướp lá chắn của kẻ địch.',
      en: 'Strips, shatters, or steals active enemy shields.',
    },
  },
  {
    id: 'dispel',
    category: 'utility',
    name: { vi: 'Giải Buff địch / Đổi vị trí', en: 'Dispel / Steal Buffs' },
    description: {
      vi: 'Xóa bỏ buff có lợi hoặc đảo vị trí khiến địch mất lợi thế bố cục.',
      en: 'Removes enemy buffs or swaps enemy positions.',
    },
  },
  {
    id: 'summon',
    category: 'utility',
    name: { vi: 'Triệu hồi / Phân thân', en: 'Summon / Clone' },
    description: {
      vi: 'Tạo sinh vật triệu hồi hoặc phân thân hỗ trợ câu kéo sát thương và gây dame.',
      en: 'Summons minions, spirits, or clones to soak hits and deal extra damage.',
    },
  },
  {
    id: 'transform',
    category: 'utility',
    name: { vi: 'Biến hình / Chuyển dạng', en: 'Transform / Morph' },
    description: {
      vi: 'Thay đổi hình thái chiến đấu để mở khóa bộ chỉ số hoặc cơ chế mới.',
      en: 'Shifts combat form to unlock enhanced stats or skill behavior.',
    },
  },
  {
    id: 'legion_skill',
    category: 'utility',
    name: { vi: 'Kỹ năng Legion (Hỗ trợ ngoài sân)', en: 'Legion Skill (Off-Field Passive)' },
    description: {
      vi: 'Cơ chế đặc quyền UR cho phép kích hoạt buff/debuff PvE ngay cả khi không ra sân (cần A0+).',
      en: 'UR privilege granting global PvE buffs/debuffs even from off-field once Awakened.',
    },
  },
];

export const MECHANIC_MAP: Record<MechanicId, MechanicDef> = Object.fromEntries(
  MECHANICS.map((m) => [m.id, m])
) as Record<MechanicId, MechanicDef>;
