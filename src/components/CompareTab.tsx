import React, { useMemo } from 'react';
import { ArrowLeftRight, Plus } from 'lucide-react';
import { HEROES, getHeroById } from '../data/heroes';
import { MECHANIC_MAP } from '../data/mechanics';
import { useApp } from '../context/AppContext';
import { CLASS_LABELS, EQUIP_LABELS, UI_TEXT, loc } from '../i18n/translations';
import { HeroAvatar } from './HeroAvatar';
import { FactionBadge, RarityBadge, TierBadge } from './Badges';

const PRESET_PAIRS: { label: string; a: string; b: string }[] = [
  { label: 'Aeon Rista vs Wistful Feng', a: 'aeon-rista', b: 'wistful-feng' },
  { label: 'Angela vs Heartcore Angela', a: 'angela', b: 'heartcore-angela' },
  { label: 'Singularity Lunox vs Akashic', a: 'singularity-lunox', b: 'akashic' },
  { label: 'Infinia Crocell vs Skuld Norns', a: 'infinia-crocell', b: 'skuld-norns' },
];

export const CompareTab: React.FC = () => {
  const {
    lang,
    compareIds,
    setCompareHero,
    swapCompareHeroes,
    openHeroModal,
    addHeroToFirstFreeSlot,
  } = useApp();

  const playable = useMemo(() => HEROES.filter((h) => h.pveTier !== 'Fodder'), []);
  const heroA = getHeroById(compareIds[0]);
  const heroB = getHeroById(compareIds[1]);

  const sharedMechanics = useMemo(() => {
    if (!heroA || !heroB) return [];
    const setB = new Set(heroB.mechanics);
    return heroA.mechanics.filter((m) => setB.has(m));
  }, [heroA, heroB]);

  const uniqueA = useMemo(() => {
    if (!heroA || !heroB) return heroA?.mechanics ?? [];
    const setB = new Set(heroB.mechanics);
    return heroA.mechanics.filter((m) => !setB.has(m));
  }, [heroA, heroB]);

  const uniqueB = useMemo(() => {
    if (!heroA || !heroB) return heroB?.mechanics ?? [];
    const setA = new Set(heroA.mechanics);
    return heroB.mechanics.filter((m) => !setA.has(m));
  }, [heroA, heroB]);

  return (
    <section className="space-y-4">
      {/* Header & Presets */}
      <div className="mla-surface rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {loc(UI_TEXT.compareTitle, lang)}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === 'vi'
                ? 'Đặt 2 tướng cạnh nhau để so sánh Tier, trang bị đề xuất, ưu tiên đầu tư và sự khác biệt về Cơ chế chiến đấu.'
                : 'Compare two heroes side by side across Tiers, investment priority, gear, and combat mechanics.'}
            </p>
          </div>
          <button
            type="button"
            onClick={swapCompareHeroes}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold mla-pill cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {loc(UI_TEXT.swapHeroes, lang)}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[var(--text-muted)] mr-1">
            {lang === 'vi' ? 'Gợi ý nhanh:' : 'Quick pairs:'}
          </span>
          {PRESET_PAIRS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setCompareHero(0, p.a);
                setCompareHero(1, p.b);
              }}
              className="rounded-full px-3 py-1 text-[11px] font-semibold mla-pill cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {[0, 1].map((idx) => {
            const currentId = compareIds[idx as 0 | 1] ?? '';
            return (
              <div key={idx} className="mla-elevated rounded-xl p-3 space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === 'vi' ? `Tướng ${idx === 0 ? 'A' : 'B'}` : `Hero ${idx === 0 ? 'A' : 'B'}`}
                </label>
                <select
                  value={currentId}
                  onChange={(e) => setCompareHero(idx as 0 | 1, e.target.value || null)}
                  className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm mla-surface text-[var(--text-primary)] cursor-pointer"
                >
                  <option value="">-- {lang === 'vi' ? 'Chọn tướng' : 'Select hero'} --</option>
                  {playable.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.rarity} • {h.factions.join('/')})
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Matrix */}
      {heroA && heroB && (
        <div className="space-y-4">
          {/* Top Hero Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[heroA, heroB].map((hero) => (
              <div key={hero.id} className="mla-surface rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => openHeroModal(hero.id)}
                  >
                    <HeroAvatar hero={hero} size="md" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-base text-[var(--text-primary)] hover:text-[var(--accent-gold)]">
                          {hero.name}
                        </h3>
                        <RarityBadge rarity={hero.rarity} />
                      </div>
                      <p className="text-xs text-[var(--text-muted)]">{loc(hero.subtitle, lang)}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {hero.factions.map((f) => (
                          <FactionBadge key={f} faction={f} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addHeroToFirstFreeSlot(hero.id)}
                    className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold mla-btn-gold cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {loc(UI_TEXT.addToBuilder, lang)}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="mla-elevated rounded-xl p-2.5 flex items-center justify-between">
                    <span className="text-[var(--text-muted)] font-semibold">PvE Tier</span>
                    <TierBadge tier={hero.pveTier} size="md" />
                  </div>
                  <div className="mla-elevated rounded-xl p-2.5 flex items-center justify-between">
                    <span className="text-[var(--text-muted)] font-semibold">PvP Tier</span>
                    <TierBadge tier={hero.pvpTier} size="md" />
                  </div>
                  <div className="mla-elevated rounded-xl p-2.5 col-span-2">
                    <span className="text-[var(--text-muted)] font-semibold block">
                      {loc(UI_TEXT.investmentPriority, lang)}
                    </span>
                    <span className="font-bold text-[var(--accent-gold)]">{hero.investment}</span>
                    <span className="block text-[var(--text-secondary)] mt-0.5">
                      {loc(hero.investmentNote, lang)}
                    </span>
                  </div>
                  <div className="mla-elevated rounded-xl p-2.5">
                    <span className="text-[var(--text-muted)] font-semibold block">Class / Equip</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {loc(CLASS_LABELS[hero.heroClass], lang)} • {loc(EQUIP_LABELS[hero.equipType], lang)}
                    </span>
                  </div>
                  <div className="mla-elevated rounded-xl p-2.5">
                    <span className="text-[var(--text-muted)] font-semibold block">Artifact / Pet</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {hero.recommendedArtifact} • {hero.recommendedPet}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Combat Mechanics Diff */}
          <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
              {lang === 'vi' ? 'So Sánh Cơ Chế Chiến Đấu' : 'Combat Mechanics Diff'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="mla-elevated rounded-xl p-3 space-y-2 border border-emerald-400/30">
                <p className="text-xs font-bold text-emerald-400">
                  {loc(UI_TEXT.sharedMechanics, lang)} ({sharedMechanics.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {sharedMechanics.length === 0 ? (
                    <span className="text-xs text-[var(--text-muted)]">-</span>
                  ) : (
                    sharedMechanics.map((m) => (
                      <span
                        key={m}
                        className="rounded-md px-2 py-0.5 text-[11px] bg-emerald-500/15 text-emerald-300"
                      >
                        {loc(MECHANIC_MAP[m].name, lang)}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="mla-elevated rounded-xl p-3 space-y-2 border border-sky-400/30">
                <p className="text-xs font-bold text-sky-400">
                  {loc(UI_TEXT.uniqueTo, lang)} {heroA.name} ({uniqueA.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {uniqueA.map((m) => (
                    <span
                      key={m}
                      className="rounded-md px-2 py-0.5 text-[11px] bg-sky-500/15 text-sky-300"
                    >
                      {loc(MECHANIC_MAP[m].name, lang)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mla-elevated rounded-xl p-3 space-y-2 border border-amber-400/30">
                <p className="text-xs font-bold text-amber-400">
                  {loc(UI_TEXT.uniqueTo, lang)} {heroB.name} ({uniqueB.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {uniqueB.map((m) => (
                    <span
                      key={m}
                      className="rounded-md px-2 py-0.5 text-[11px] bg-amber-500/15 text-amber-300"
                    >
                      {loc(MECHANIC_MAP[m].name, lang)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-side Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[heroA, heroB].map((hero) => (
              <div key={hero.id} className="mla-surface rounded-2xl p-4 space-y-2.5">
                <h4 className="text-sm font-extrabold text-[var(--accent-gold)]">
                  {hero.name} — {loc(UI_TEXT.fullAbilities, lang)} ({hero.skills.length})
                </h4>
                <div className="space-y-2">
                  {hero.skills.map((sk, idx) => (
                    <div key={idx} className="mla-elevated rounded-xl p-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-[var(--text-primary)]">
                          {loc(sk.name, lang)}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-[var(--accent-gold)]">
                          {sk.type}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {loc(sk.description, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
