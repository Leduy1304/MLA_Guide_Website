export type Lang = 'vi' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface LocalizedText {
  vi: string;
  en: string;
}

export type Tier = 'S+' | 'S' | 'A' | 'B' | 'C' | 'D' | '?' | 'Fodder';
export type Rarity = 'UR' | 'SSR' | 'SR' | 'R';
export type Faction =
  | 'Elemental'
  | 'Tech'
  | 'Martial'
  | 'Light'
  | 'Dark'
  | 'Order'
  | 'Chaos'
  | 'Astral';

export type HeroClass = 'Tank' | 'Fighter' | 'Mage' | 'Marksman' | 'Support';
export type EquipType = 'Heavy' | 'Medium' | 'Light';

export type MechanicCategory = 'control' | 'survival' | 'energy' | 'damage' | 'utility';

export type MechanicId =
  // Control (10)
  | 'stun'
  | 'charm'
  | 'sleep'
  | 'silence'
  | 'freeze'
  | 'taunt'
  | 'knockback_pull'
  | 'horrify'
  | 'weaken_blind'
  | 'banish'
  // Survival (9)
  | 'heal'
  | 'shield'
  | 'death_immunity'
  | 'revive'
  | 'invincible'
  | 'cc_immunity'
  | 'dmg_reduction'
  | 'lifesteal'
  | 'cleanse'
  // Energy & Tempo (4)
  | 'energy_battery'
  | 'self_energy'
  | 'energy_drain'
  | 'speed_agility'
  // Damage & Targeting (6)
  | 'aoe'
  | 'max_hp_dmg'
  | 'true_dmg'
  | 'backline_dive'
  | 'execute'
  | 'dot'
  // Buffs & Utility (8)
  | 'team_buffs'
  | 'def_shred'
  | 'anti_heal'
  | 'shield_break'
  | 'dispel'
  | 'summon'
  | 'transform'
  | 'legion_skill';

export interface MechanicDef {
  id: MechanicId;
  category: MechanicCategory;
  name: LocalizedText;
  description: LocalizedText;
}

export interface HeroSkill {
  name: LocalizedText;
  type: 'Ultimate' | 'Skill' | 'Passive' | 'Realm';
  description: LocalizedText;
  upgrades?: LocalizedText[];
  mechanics: MechanicId[];
}

export interface HeroRoleFlags {
  tank?: boolean;
  carry?: boolean;
  sustain?: boolean;
  battery?: boolean;
  cc?: boolean;
  lifesaver?: boolean;
}

export interface HeroPartner {
  heroId: string;
  type: 'meta' | 'tactical';
  note: LocalizedText;
}

export interface Hero {
  id: string;
  name: string;
  subtitle: LocalizedText;
  rarity: Rarity;
  factions: Faction[];
  isHybrid?: boolean;
  primalTag?: 'Primal Chaos' | 'Primal Order';
  legionTag?: 'Legion PvE';
  heroClass: HeroClass;
  equipType: EquipType;
  releaseYear: number;
  pveTier: Tier;
  pvpTier: Tier;
  investment: string;
  investmentNote: LocalizedText;
  recommendedArtifact: string;
  recommendedPet: string;
  roles: LocalizedText[];
  roleFlags: HeroRoleFlags;
  mechanics: MechanicId[];
  skills: HeroSkill[];
  svOrlayGlory: {
    sv: LocalizedText;
    orlay: LocalizedText;
    glory: LocalizedText;
  };
  partners: HeroPartner[];
  imageUrl?: string;
}

export type MetaTeamMode = 'campaign' | 'minos' | 'guild_boss' | 'apocalypse' | 'pvp';
export type BudgetTier = 'f2p' | 'mid' | 'endgame_oc' | 'endgame_ur';
export type FormationSlotKey = 'backTop' | 'backBot' | 'midTop' | 'midBot' | 'front';

export interface MetaTeamSlot {
  heroId: string;
  role: LocalizedText;
}

export interface MetaTeam {
  id: string;
  name: LocalizedText;
  mode: MetaTeamMode;
  pveSubMode?: 'beginner' | 'campaign' | 'boss' | 'towers';
  tier: Tier;
  budget: BudgetTier;
  relic?: string;
  stageRule?: LocalizedText;
  slots: Record<FormationSlotKey, MetaTeamSlot>;
  summary: LocalizedText;
  manualTiming?: LocalizedText;
  substitutes: {
    replaceHeroId: string;
    alternatives: string[];
  }[];
}

export interface Artifact {
  id: string;
  name: LocalizedText;
  category: 'Basic' | 'Sacred' | 'Glory';
  classRestriction?: HeroClass;
  unlockInfo?: LocalizedText;
  effect: LocalizedText;
  breakpoint: LocalizedText;
  bestHeroIds: string[];
}

export interface AncientRelic {
  id: string;
  name: LocalizedText;
  type: 'Epic' | 'Unique';
  energyCost?: number;
  effect: LocalizedText;
}

export interface PetEidolon {
  id: string;
  name: LocalizedText;
  rarity: 'Legendary' | 'Epic' | 'Elite';
  role: LocalizedText;
  effect: LocalizedText;
  infuseWith?: string;
  bestHeroIds: string[];
}

export interface ResonanceSystem {
  id: string;
  name: LocalizedText;
  trigger: LocalizedText;
  tiers: LocalizedText[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  category: 'growth' | 'combat' | 'modes' | 'summon';
  title: LocalizedText;
  summary: LocalizedText;
  tip?: LocalizedText;
}

export interface SavedTeam {
  id: string;
  name: string;
  slots: Record<FormationSlotKey, string | null>;
  createdAt: string;
}

export type AppTab =
  | 'heroes'
  | 'mechanics'
  | 'meta'
  | 'builder'
  | 'my_heroes'
  | 'artifacts'
  | 'compare'
  | 'calculator';
