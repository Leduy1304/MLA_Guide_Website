import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, Search, Star } from 'lucide-react';
import { HEROES } from '../data/heroes';
import { MECHANIC_MAP, MECHANICS } from '../data/mechanics';
import { useApp } from '../context/AppContext';
import { MECHANIC_CATEGORY_LABELS, UI_TEXT, loc } from '../i18n/translations';
import type { Faction, MechanicCategory, MechanicId, Rarity } from '../types';
import { HeroAvatar } from './HeroAvatar';
import { FactionBadge, RarityBadge } from './Badges';

const CATEGORIES: MechanicCategory[] = ['control', 'survival', 'energy', 'damage', 'utility'];
const FACTIONS_LIST: Faction[] = ['Elemental', 'Tech', 'Martial', 'Light', 'Dark', 'Order', 'Chaos', 'Astral'];

export const ByMechanicTab: React.FC = () => {
  const { lang, myHeroes, openHeroModal, addHeroToFirstFreeSlot } = useApp();

  const [selectedMech, setSelectedMech] = useState<MechanicId>('energy_battery');
  const [mechSearch, setMechSearch] = useState('');
  const [factionFilter, setFactionFilter] = useState<'ALL' | Faction>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | Rarity>('ALL');
  const [onlyOwned, setOnlyOwned] = useState(false);

  const mySet = useMemo(() => new Set(myHeroes), [myHeroes]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    MECHANICS.forEach((m) => (map[m.id] = 0));
    HEROES.forEach((h) => {
      if (factionFilter !== 'ALL' && !h.factions.includes(factionFilter)) return;
      if (rarityFilter !== 'ALL' && h.rarity !== rarityFilter) return;
      if (onlyOwned && !mySet.has(h.id)) return;
      h.mechanics.forEach((m) => {
        map[m] = (map[m] ?? 0) + 1;
      });
    });
    return map;
  }, [factionFilter, rarityFilter, onlyOwned, mySet]);

  const activeMechDef = MECHANIC_MAP[selectedMech];

  const matchingHeroes = useMemo(() => {
    return HEROES.filter((h) => {
      if (!h.mechanics.includes(selectedMech)) return false;
      if (factionFilter !== 'ALL' && !h.factions.includes(factionFilter)) return false;
      if (rarityFilter !== 'ALL' && h.rarity !== rarityFilter) return false;
      if (onlyOwned && !mySet.has(h.id)) return false;
      return true;
    });
  }, [selectedMech, factionFilter, rarityFilter, onlyOwned, mySet]);

  return (
    <section className="space-y-4">
      {/* Top Bar Filters */}
      <div className="mla-surface rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
            {loc(UI_TEXT.mechanicExplorerTitle, lang)}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === 'vi'
              ? 'Chọn một cơ chế ở cột trái để xem danh sách tướng và chính xác kỹ năng kích hoạt.'
              : 'Pick a combat mechanic on the left to inspect matching heroes and exact skills.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={factionFilter}
            onChange={(e) => setFactionFilter(e.target.value as 'ALL' | Faction)}
            aria-label={loc(UI_TEXT.filterFaction, lang)}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
          >
            <option value="ALL">
              {loc(UI_TEXT.filterFaction, lang)}: {loc(UI_TEXT.all, lang)}
            </option>
            {FACTIONS_LIST.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <select
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value as 'ALL' | Rarity)}
            aria-label={loc(UI_TEXT.filterRarity, lang)}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
          >
            <option value="ALL">
              {loc(UI_TEXT.filterRarity, lang)}: {loc(UI_TEXT.all, lang)}
            </option>
            <option value="UR">UR</option>
            <option value="SSR">SSR</option>
            <option value="SR">SR</option>
            <option value="R">R</option>
          </select>

          <button
            type="button"
            onClick={() => setOnlyOwned((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              onlyOwned ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${onlyOwned ? 'fill-current' : ''}`} />
            {loc(UI_TEXT.myHeroesOnly, lang)}
          </button>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-4 items-start">
        {/* Left Sidebar: 37 Mechanics */}
        <aside className="mla-surface rounded-2xl p-3.5 space-y-3 lg:sticky lg:top-28 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-muted)]" />
            <input
              type="text"
              value={mechSearch}
              onChange={(e) => setMechSearch(e.target.value)}
              placeholder={loc(UI_TEXT.mechanicSearchPlaceholder, lang)}
              className="w-full rounded-xl pl-8 pr-3 py-1.5 text-xs mla-elevated text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>

          {CATEGORIES.map((cat) => {
            const q = mechSearch.trim().toLowerCase();
            const items = MECHANICS.filter(
              (m) =>
                m.category === cat &&
                (!q ||
                  m.name.vi.toLowerCase().includes(q) ||
                  m.name.en.toLowerCase().includes(q))
            );
            if (items.length === 0) return null;
            return (
              <div key={cat} className="space-y-1">
                <h3 className="px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                  {loc(MECHANIC_CATEGORY_LABELS[cat], lang)}
                </h3>
                <div className="space-y-1">
                  {items.map((m) => {
                    const active = selectedMech === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMech(m.id)}
                        className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs text-left transition cursor-pointer ${
                          active ? 'mla-pill-active' : 'mla-pill'
                        }`}
                      >
                        <span className="truncate font-medium">{loc(m.name, lang)}</span>
                        <span className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)] tabular-nums">
                          {counts[m.id] ?? 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* Right Pane: Matching Heroes + Exact Skills */}
        <div className="space-y-3">
          <div className="mla-surface rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-[var(--accent-gold)]">
                  {loc(activeMechDef.name, lang)}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {loc(activeMechDef.description, lang)}
                </p>
              </div>
              <span className="rounded-xl px-3 py-1.5 text-xs font-bold mla-elevated text-[var(--text-primary)] tabular-nums">
                {matchingHeroes.length} {loc(UI_TEXT.ofHeroes, lang)}
              </span>
            </div>
          </div>

          {matchingHeroes.length === 0 ? (
            <div className="mla-surface rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
              {loc(UI_TEXT.noHeroesMatch, lang)}
            </div>
          ) : (
            <div className="space-y-3">
              {matchingHeroes.map((hero) => {
                const relevantSkills = hero.skills.filter((s) =>
                  s.mechanics.includes(selectedMech)
                );
                const skillsToShow = relevantSkills.length > 0 ? relevantSkills : hero.skills.slice(0, 2);

                return (
                  <article
                    key={hero.id}
                    className="mla-surface rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => openHeroModal(hero.id)}
                      >
                        <HeroAvatar hero={hero} size="sm" />
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="font-bold text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent-gold)]">
                              {hero.name}
                            </h4>
                            <RarityBadge rarity={hero.rarity} />
                            {hero.factions.map((f) => (
                              <FactionBadge key={f} faction={f} />
                            ))}
                          </div>
                          <p className="text-xs text-[var(--text-muted)] mt-0.5">
                            {loc(hero.subtitle, lang)} • {hero.investment}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openHeroModal(hero.id)}
                          className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {loc(UI_TEXT.openDossier, lang)}
                        </button>
                        <button
                          type="button"
                          onClick={() => addHeroToFirstFreeSlot(hero.id)}
                          className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold mla-btn-gold cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          {loc(UI_TEXT.addToBuilder, lang)}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {skillsToShow.map((sk, i) => (
                        <div key={i} className="mla-elevated rounded-xl p-3 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-xs text-[var(--text-primary)]">
                              {loc(sk.name, lang)}
                            </span>
                            <span className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase bg-[var(--bg-surface)] text-[var(--accent-gold)] border border-[var(--border-subtle)]">
                              {sk.type}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {loc(sk.description, lang)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
