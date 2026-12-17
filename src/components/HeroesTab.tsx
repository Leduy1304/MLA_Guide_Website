import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, GitCompare, Plus, RotateCcw, Search, Star, Swords, Trophy, Check } from 'lucide-react';
import { HEROES } from '../data/heroes';
import { MECHANIC_MAP, MECHANICS } from '../data/mechanics';
import { useApp } from '../context/AppContext';
import {
  CLASS_LABELS,
  EQUIP_LABELS,
  MECHANIC_CATEGORY_LABELS,
  UI_TEXT,
  loc,
} from '../i18n/translations';
import type {
  EquipType,
  Faction,
  Hero,
  HeroClass,
  MechanicCategory,
  MechanicId,
  Rarity,
  Tier,
} from '../types';
import { HeroAvatar } from './HeroAvatar';
import { ClassBadge, FACTION_COLORS, FactionBadge, RarityBadge, SpecialTagBadge } from './Badges';
import { SLOT_KEYS } from '../utils/shareLink';

const TIER_ORDER: Record<Tier, number> = {
  'S+': 0,
  S: 1,
  A: 2,
  B: 3,
  C: 4,
  D: 5,
  '?': 6,
  Fodder: 7,
};

const RARITY_ORDER: Record<Rarity, number> = {
  UR: 0,
  SSR: 1,
  SR: 2,
  R: 3,
};

const TIERS_LIST: Tier[] = ['S+', 'S', 'A', 'B', 'C', 'D', '?', 'Fodder'];
const RARITIES_LIST: Rarity[] = ['UR', 'SSR', 'SR', 'R'];
const FACTIONS_LIST: Faction[] = ['Elemental', 'Tech', 'Martial', 'Light', 'Dark', 'Order', 'Chaos', 'Astral'];
const CLASSES_LIST: HeroClass[] = ['Tank', 'Fighter', 'Mage', 'Marksman', 'Support'];
const EQUIPS_LIST: EquipType[] = ['Heavy', 'Medium', 'Light'];
const CATEGORIES: MechanicCategory[] = ['control', 'survival', 'energy', 'damage', 'utility'];

type FactionFilter = 'ALL' | Faction | 'HYBRID' | 'PRIMAL' | 'LEGION';

export const HeroesTab: React.FC = () => {
  const {
    lang,
    myHeroes,
    toggleMyHero,
    builderSlots,
    addHeroToFirstFreeSlot,
    openHeroModal,
    addHeroToCompare,
  } = useApp();

  const [search, setSearch] = useState('');
  const [tierMode, setTierMode] = useState<'pve' | 'pvp'>('pve');
  const [sortBy, setSortBy] = useState<'tier' | 'name' | 'newest' | 'rarity'>('tier');
  const [onlyOwned, setOnlyOwned] = useState(false);

  const [tierFilter, setTierFilter] = useState<'ALL' | Tier>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | Rarity>('ALL');
  const [factionFilter, setFactionFilter] = useState<FactionFilter>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | HeroClass>('ALL');
  const [equipFilter, setEquipFilter] = useState<'ALL' | EquipType>('ALL');

  const [mechPanelOpen, setMechPanelOpen] = useState(false);
  const [selectedMechs, setSelectedMechs] = useState<MechanicId[]>([]);
  const [mechMatchMode, setMechMatchMode] = useState<'AND' | 'OR'>('AND');

  const mySet = useMemo(() => new Set(myHeroes), [myHeroes]);
  const builderSet = useMemo(
    () => new Set(SLOT_KEYS.map((k) => builderSlots[k]).filter((x): x is string => Boolean(x))),
    [builderSlots]
  );

  const mechanicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    MECHANICS.forEach((m) => (counts[m.id] = 0));
    HEROES.forEach((h) => {
      h.mechanics.forEach((m) => {
        counts[m] = (counts[m] ?? 0) + 1;
      });
    });
    return counts;
  }, []);

  const toggleMechanic = (id: MechanicId) => {
    setSelectedMechs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const resetAllFilters = () => {
    setSearch('');
    setOnlyOwned(false);
    setTierFilter('ALL');
    setRarityFilter('ALL');
    setFactionFilter('ALL');
    setClassFilter('ALL');
    setEquipFilter('ALL');
    setSelectedMechs([]);
  };

  const filteredHeroes = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = HEROES.filter((hero: Hero) => {
      if (onlyOwned && !mySet.has(hero.id)) return false;

      const activeTier = tierMode === 'pve' ? hero.pveTier : hero.pvpTier;
      if (tierFilter !== 'ALL' && activeTier !== tierFilter) return false;
      if (rarityFilter !== 'ALL' && hero.rarity !== rarityFilter) return false;

      if (factionFilter !== 'ALL') {
        if (factionFilter === 'HYBRID' && !hero.isHybrid) return false;
        else if (factionFilter === 'PRIMAL' && !hero.primalTag) return false;
        else if (factionFilter === 'LEGION' && !hero.legionTag) return false;
        else if (
          factionFilter !== 'HYBRID' &&
          factionFilter !== 'PRIMAL' &&
          factionFilter !== 'LEGION' &&
          !hero.factions.includes(factionFilter)
        ) {
          return false;
        }
      }

      if (classFilter !== 'ALL' && hero.heroClass !== classFilter) return false;
      if (equipFilter !== 'ALL' && hero.equipType !== equipFilter) return false;

      if (selectedMechs.length > 0) {
        if (mechMatchMode === 'AND') {
          if (!selectedMechs.every((m) => hero.mechanics.includes(m))) return false;
        } else {
          if (!selectedMechs.some((m) => hero.mechanics.includes(m))) return false;
        }
      }

      if (q) {
        const haystack = [
          hero.name,
          hero.subtitle.vi,
          hero.subtitle.en,
          ...hero.factions,
          hero.heroClass,
          ...hero.mechanics.map((m) => `${MECHANIC_MAP[m].name.vi} ${MECHANIC_MAP[m].name.en}`),
          ...hero.skills.map((s) => `${s.name.vi} ${s.name.en} ${s.description.vi} ${s.description.en}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'tier') {
        const ta = TIER_ORDER[tierMode === 'pve' ? a.pveTier : a.pvpTier];
        const tb = TIER_ORDER[tierMode === 'pve' ? b.pveTier : b.pvpTier];
        if (ta !== tb) return ta - tb;
        if (RARITY_ORDER[a.rarity] !== RARITY_ORDER[b.rarity]) {
          return RARITY_ORDER[a.rarity] - RARITY_ORDER[b.rarity];
        }
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'newest') return b.releaseYear - a.releaseYear || a.name.localeCompare(b.name);
      return RARITY_ORDER[a.rarity] - RARITY_ORDER[b.rarity] || a.name.localeCompare(b.name);
    });
  }, [
    search,
    onlyOwned,
    mySet,
    tierMode,
    tierFilter,
    rarityFilter,
    factionFilter,
    classFilter,
    equipFilter,
    selectedMechs,
    mechMatchMode,
    sortBy,
  ]);

  const hasActiveFilters =
    search !== '' ||
    onlyOwned ||
    tierFilter !== 'ALL' ||
    rarityFilter !== 'ALL' ||
    factionFilter !== 'ALL' ||
    classFilter !== 'ALL' ||
    equipFilter !== 'ALL' ||
    selectedMechs.length > 0;

  return (
    <section className="space-y-4">
      {/* Filter Control Panel */}
      <div className="mla-surface rounded-2xl p-4 space-y-3.5">
        {/* Top Bar: Search + Mode Toggle + Sort + Owned */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={loc(UI_TEXT.searchHeroPlaceholder, lang)}
              aria-label={loc(UI_TEXT.searchHeroPlaceholder, lang)}
              className="w-full rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm mla-elevated text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold-border)]"
            />
          </div>

          {/* PvE / PvP Tier Toggle */}
          <div
            role="group"
            aria-label={lang === 'vi' ? 'Chế độ xếp hạng PvE hoặc PvP' : 'Tier mode'}
            className="inline-flex rounded-xl p-0.5 mla-elevated"
          >
            <button
              type="button"
              onClick={() => setTierMode('pve')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                tierMode === 'pve'
                  ? 'mla-pill-active'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Swords className="h-3.5 w-3.5" />
              {loc(UI_TEXT.pveTier, lang)}
            </button>
            <button
              type="button"
              onClick={() => setTierMode('pvp')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                tierMode === 'pvp'
                  ? 'mla-pill-active'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Trophy className="h-3.5 w-3.5" />
              {loc(UI_TEXT.pvpTier, lang)}
            </button>
          </div>

          {/* Sort */}
          <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <span>{loc(UI_TEXT.sortLabel, lang)}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'tier' | 'name' | 'newest' | 'rarity')}
              className="rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-elevated text-[var(--text-primary)] focus:outline-none cursor-pointer"
            >
              <option value="tier">{loc(UI_TEXT.sortTier, lang)}</option>
              <option value="name">{loc(UI_TEXT.sortName, lang)}</option>
              <option value="newest">{loc(UI_TEXT.sortNewest, lang)}</option>
              <option value="rarity">{loc(UI_TEXT.sortRarity, lang)}</option>
            </select>
          </label>

          {/* My Heroes Only */}
          <button
            type="button"
            onClick={() => setOnlyOwned((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              onlyOwned ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${onlyOwned ? 'fill-current' : ''}`} />
            {loc(UI_TEXT.myHeroesOnly, lang)}
          </button>
        </div>

        {/* Multi-row Pill Filters */}
        <div className="space-y-2 pt-1 text-xs">
          {/* Tier Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {tierMode === 'pve' ? 'PVE ' : 'PVP '}
              {loc(UI_TEXT.filterTier, lang)}
            </span>
            <button
              type="button"
              onClick={() => setTierFilter('ALL')}
              className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                tierFilter === 'ALL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(UI_TEXT.all, lang)}
            </button>
            {TIERS_LIST.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTierFilter(t)}
                className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                  tierFilter === t ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                {t === '?'
                  ? loc(UI_TEXT.newHeroOption, lang)
                  : t === 'Fodder'
                    ? loc(UI_TEXT.fodderOption, lang)
                    : t}
              </button>
            ))}
          </div>

          {/* Rarity Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.filterRarity, lang)}
            </span>
            <button
              type="button"
              onClick={() => setRarityFilter('ALL')}
              className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                rarityFilter === 'ALL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(UI_TEXT.all, lang)}
            </button>
            {RARITIES_LIST.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRarityFilter(r)}
                className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                  rarityFilter === r ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Faction Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.filterFaction, lang)}
            </span>
            <button
              type="button"
              onClick={() => setFactionFilter('ALL')}
              className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                factionFilter === 'ALL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(UI_TEXT.all, lang)}
            </button>
            {FACTIONS_LIST.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFactionFilter(f)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                  factionFilter === f ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: FACTION_COLORS[f].dot }}
                />
                {f}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFactionFilter('HYBRID')}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                factionFilter === 'HYBRID' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              {loc(UI_TEXT.hybridsOption, lang)}
            </button>
            <button
              type="button"
              onClick={() => setFactionFilter('PRIMAL')}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                factionFilter === 'PRIMAL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-pink-400" />
              {loc(UI_TEXT.primalOption, lang)}
            </button>
            <button
              type="button"
              onClick={() => setFactionFilter('LEGION')}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                factionFilter === 'LEGION' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              {loc(UI_TEXT.legionOption, lang)}
            </button>
          </div>

          {/* Class Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.filterClass, lang)}
            </span>
            <button
              type="button"
              onClick={() => setClassFilter('ALL')}
              className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                classFilter === 'ALL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(UI_TEXT.all, lang)}
            </button>
            {CLASSES_LIST.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClassFilter(c)}
                className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                  classFilter === c ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                {loc(CLASS_LABELS[c], lang)}
              </button>
            ))}
          </div>

          {/* Equip Type Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.filterEquip, lang)}
            </span>
            <button
              type="button"
              onClick={() => setEquipFilter('ALL')}
              className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                equipFilter === 'ALL' ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(UI_TEXT.all, lang)}
            </button>
            {EQUIPS_LIST.map((eq) => (
              <button
                key={eq}
                type="button"
                onClick={() => setEquipFilter(eq)}
                className={`rounded-full px-2.5 py-1 text-xs cursor-pointer ${
                  equipFilter === eq ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                {loc(EQUIP_LABELS[eq], lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible Mechanics Filter Bar */}
        <div className="border-t border-[var(--border-subtle)] pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMechPanelOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold mla-pill cursor-pointer"
            >
              {mechPanelOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              <span>
                {loc(UI_TEXT.filterByMechanics, lang)} ({selectedMechs.length} {loc(UI_TEXT.activeCount, lang)})
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full p-0.5 mla-elevated text-xs">
                <button
                  type="button"
                  onClick={() => setMechMatchMode('AND')}
                  className={`rounded-full px-3 py-1 font-semibold cursor-pointer ${
                    mechMatchMode === 'AND' ? 'mla-pill-active' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {loc(UI_TEXT.matchAll, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => setMechMatchMode('OR')}
                  className={`rounded-full px-3 py-1 font-semibold cursor-pointer ${
                    mechMatchMode === 'OR' ? 'mla-pill-active' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {loc(UI_TEXT.matchAny, lang)}
                </button>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill text-rose-400 hover:text-rose-300 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {loc(UI_TEXT.resetFilters, lang)}
                </button>
              )}
            </div>
          </div>

          {mechPanelOpen && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 pt-2">
              {CATEGORIES.map((cat) => {
                const items = MECHANICS.filter((m) => m.category === cat);
                return (
                  <div key={cat} className="mla-elevated rounded-xl p-3 space-y-2">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                      {loc(MECHANIC_CATEGORY_LABELS[cat], lang)} ({items.length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((m) => {
                        const active = selectedMechs.includes(m.id);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleMechanic(m.id)}
                            title={loc(m.description, lang)}
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] cursor-pointer ${
                              active ? 'mla-pill-active' : 'mla-pill'
                            }`}
                          >
                            <span>{loc(m.name, lang)}</span>
                            <span className="opacity-65 tabular-nums">({mechanicCounts[m.id] ?? 0})</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-1 text-xs sm:text-sm text-[var(--text-muted)]">
        <p className="tabular-nums">
          {loc(UI_TEXT.showingHeroes, lang)}{' '}
          <strong className="text-[var(--text-primary)]">{filteredHeroes.length}</strong> / {HEROES.length}{' '}
          {loc(UI_TEXT.ofHeroes, lang)} (
          {tierMode === 'pve' ? loc(UI_TEXT.showingPveMode, lang) : loc(UI_TEXT.showingPvpMode, lang)})
        </p>
      </div>

      {/* 4-Column Hero Grid */}
      {filteredHeroes.length === 0 ? (
        <div className="mla-surface rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-[var(--text-muted)]">{loc(UI_TEXT.noHeroesMatch, lang)}</p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold mla-btn-gold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {loc(UI_TEXT.resetFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredHeroes.map((hero) => {
            const activeTier = tierMode === 'pve' ? hero.pveTier : hero.pvpTier;
            const isOwned = mySet.has(hero.id);
            const inBuilder = builderSet.has(hero.id);
            const shownMechs = hero.mechanics.slice(0, 4);
            const overflowCount = hero.mechanics.length - shownMechs.length;

            return (
              <article
                key={hero.id}
                onClick={() => openHeroModal(hero.id)}
                className={`hero-card rounded-2xl p-3.5 flex flex-col justify-between gap-3 cursor-pointer ${
                  hero.rarity === 'UR' ? 'hero-card-ur' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Top Row */}
                  <div className="flex items-start gap-3">
                    <HeroAvatar hero={hero} tier={activeTier} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <h3 className="font-bold text-[15px] text-[var(--text-primary)] truncate">
                          {hero.name}
                        </h3>
                        <RarityBadge rarity={hero.rarity} />
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {loc(hero.subtitle, lang)}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {hero.factions.map((f) => (
                          <FactionBadge key={f} faction={f} />
                        ))}
                        {hero.primalTag && <SpecialTagBadge label={hero.primalTag} variant="primal" />}
                        {hero.legionTag && <SpecialTagBadge label={hero.legionTag} variant="legion" />}
                        <ClassBadge heroClass={hero.heroClass} />
                      </div>
                    </div>
                  </div>

                  {/* Mechanics Pills */}
                  <div className="flex flex-wrap gap-1">
                    {shownMechs.map((m) => (
                      <span
                        key={m}
                        className="rounded-md px-2 py-0.5 text-[11px] mla-elevated text-[var(--text-secondary)]"
                      >
                        {loc(MECHANIC_MAP[m].name, lang)}
                      </span>
                    ))}
                    {overflowCount > 0 && (
                      <span className="rounded-md px-2 py-0.5 text-[11px] font-semibold mla-elevated text-[var(--text-muted)]">
                        +{overflowCount}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div
                  className="grid grid-cols-[1fr_1fr_auto] gap-1.5 pt-1 border-t border-[var(--border-subtle)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => toggleMyHero(hero.id)}
                    className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                      isOwned ? 'mla-pill-active' : 'mla-pill'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 shrink-0 ${isOwned ? 'fill-current' : ''}`} />
                    <span>{isOwned ? loc(UI_TEXT.markedHero, lang) : loc(UI_TEXT.markHero, lang)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addHeroToFirstFreeSlot(hero.id)}
                    className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                      inBuilder ? 'mla-pill-active' : 'mla-pill'
                    }`}
                  >
                    {inBuilder ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Plus className="h-3.5 w-3.5 shrink-0" />}
                    <span>{inBuilder ? loc(UI_TEXT.inBuilder, lang) : loc(UI_TEXT.addToBuilder, lang)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addHeroToCompare(hero.id)}
                    title={loc(UI_TEXT.addCompare, lang)}
                    aria-label={`${loc(UI_TEXT.addCompare, lang)} ${hero.name}`}
                    className="inline-flex items-center justify-center rounded-lg px-2 py-1.5 text-xs mla-pill cursor-pointer"
                  >
                    <GitCompare className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
