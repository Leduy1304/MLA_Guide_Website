import React, { useEffect } from 'react';
import { GitCompare, Plus, Star, X, Layers } from 'lucide-react';
import { getHeroById } from '../data/heroes';
import { MECHANIC_MAP } from '../data/mechanics';
import { META_TEAMS } from '../data/metaTeams';
import { useApp } from '../context/AppContext';
import { CLASS_LABELS, EQUIP_LABELS, UI_TEXT, loc } from '../i18n/translations';
import { HeroAvatar } from './HeroAvatar';
import { ClassBadge, FactionBadge, RarityBadge, SpecialTagBadge, TermBadge, TierBadge } from './Badges';
import { SLOT_KEYS } from '../utils/shareLink';

export const HeroDetailModal: React.FC = () => {
  const {
    lang,
    selectedHeroId,
    closeHeroModal,
    openHeroModal,
    myHeroes,
    toggleMyHero,
    addHeroToFirstFreeSlot,
    addHeroToCompare,
    loadTeamToBuilder,
  } = useApp();

  const hero = getHeroById(selectedHeroId);

  useEffect(() => {
    if (!hero) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeHeroModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hero, closeHeroModal]);

  if (!hero) return null;

  const isOwned = myHeroes.includes(hero.id);

  const featuredTeams = META_TEAMS.filter((t) =>
    SLOT_KEYS.some((k) => t.slots[k].heroId === hero.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      style={{ backgroundColor: 'var(--backdrop)' }}
      onClick={closeHeroModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={hero.name}
        onClick={(e) => e.stopPropagation()}
        className="mla-surface relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-6"
        style={{ boxShadow: 'var(--shadow-modal)' }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={closeHeroModal}
          aria-label={loc(UI_TEXT.dossierClose, lang)}
          className="absolute right-4 top-4 rounded-xl p-2 mla-pill cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Hero Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 pr-10">
          <HeroAvatar hero={hero} tier={hero.pveTier} size="lg" />
          <div className="flex-1 space-y-2.5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">{hero.name}</h2>
                <span className="text-sm font-medium text-[var(--text-muted)]">
                  — {loc(hero.subtitle, lang)}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <RarityBadge rarity={hero.rarity} />
                {hero.factions.map((f) => (
                  <FactionBadge key={f} faction={f} />
                ))}
                {hero.isHybrid && <SpecialTagBadge label="Hybrid" variant="hybrid" />}
                {hero.primalTag && <SpecialTagBadge label={hero.primalTag} variant="primal" />}
                {hero.legionTag && <SpecialTagBadge label={hero.legionTag} variant="legion" />}
                <ClassBadge heroClass={hero.heroClass} />
                <span className="rounded-full px-2 py-0.5 text-[11px] mla-elevated text-[var(--text-muted)]">
                  {loc(EQUIP_LABELS[hero.equipType], lang)}
                </span>
                <span className="rounded-full px-2 py-0.5 text-[11px] mla-elevated text-[var(--text-muted)] tabular-nums">
                  {loc(UI_TEXT.released, lang)}: {hero.releaseYear}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => addHeroToFirstFreeSlot(hero.id)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold mla-btn-gold cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {loc(UI_TEXT.addHeroToBuilder, lang)}
              </button>
              <button
                type="button"
                onClick={() => toggleMyHero(hero.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  isOwned ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                <Star className={`h-3.5 w-3.5 ${isOwned ? 'fill-current' : ''}`} />
                {loc(UI_TEXT.markInMyHeroes, lang)}
              </button>
              <button
                type="button"
                onClick={() => addHeroToCompare(hero.id)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold mla-pill cursor-pointer"
              >
                <GitCompare className="h-3.5 w-3.5" />
                {loc(UI_TEXT.compareThisHero, lang)}
              </button>
            </div>
          </div>
        </div>

        {/* Stat Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="mla-elevated rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {loc(UI_TEXT.pveTierCard, lang)}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {loc(CLASS_LABELS[hero.heroClass], lang)}
              </p>
            </div>
            <TierBadge tier={hero.pveTier} size="md" />
          </div>

          <div className="mla-elevated rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {loc(UI_TEXT.pvpTierCard, lang)}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">Honor Arena</p>
            </div>
            <TierBadge tier={hero.pvpTier} size="md" />
          </div>

          <div className="mla-elevated rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {loc(UI_TEXT.investmentPriority, lang)}
              </p>
              <div className="flex gap-1">
                <TermBadge term="SV30" query="SV" />
                <TermBadge term="O9" query="Orlay" />
              </div>
            </div>
            <p className="text-sm font-bold text-[var(--accent-gold)]">{hero.investment}</p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{loc(hero.investmentNote, lang)}</p>
          </div>

          <div className="mla-elevated rounded-xl p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.recommendedArtifact, lang)}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              {hero.recommendedArtifact}
            </p>
          </div>

          <div className="mla-elevated rounded-xl p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.recommendedPet, lang)}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{hero.recommendedPet}</p>
          </div>

          <div className="mla-elevated rounded-xl p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {loc(UI_TEXT.teamRoles, lang)}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {hero.roles.map((r, i) => (
                <span
                  key={i}
                  className="rounded-md px-2 py-0.5 text-xs font-medium bg-[var(--bg-pill)] text-[var(--text-primary)]"
                >
                  {loc(r, lang)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Detected Mechanics */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {loc(UI_TEXT.detectedMechanics, lang)} ({hero.mechanics.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {hero.mechanics.map((m) => (
              <span
                key={m}
                title={loc(MECHANIC_MAP[m].description, lang)}
                className="rounded-lg px-2.5 py-1 text-xs font-medium mla-pill"
              >
                {loc(MECHANIC_MAP[m].name, lang)}
              </span>
            ))}
          </div>
        </div>

        {/* Full Abilities */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
            {loc(UI_TEXT.fullAbilities, lang)} ({hero.skills.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {hero.skills.map((skill, idx) => (
              <div key={idx} className="mla-elevated rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-[var(--text-primary)]">
                    {loc(skill.name, lang)}
                  </h4>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                      skill.type === 'Ultimate'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : skill.type === 'Realm'
                          ? 'bg-pink-500/20 text-pink-300 border border-pink-400/40'
                          : 'bg-slate-500/20 text-slate-300 border border-slate-500/30'
                    }`}
                  >
                    {skill.type}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {loc(skill.description, lang)}
                </p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {skill.mechanics.map((m) => (
                    <span
                      key={m}
                      className="rounded px-1.5 py-0.5 text-[10px] bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                    >
                      {loc(MECHANIC_MAP[m].name, lang)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SV / Orlay / Glory Summary */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
              {loc(UI_TEXT.svOrlayGloryTitle, lang)}
            </h3>
            <div className="flex gap-1.5">
              <TermBadge term="SV" query="Soul Vessel" />
              <TermBadge term="Orlay" query="Orlay" />
              <TermBadge term="G8" query="Glory" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="mla-elevated rounded-xl p-3">
              <p className="text-xs font-bold text-rose-400">Soul Vessel (SV)</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                {loc(hero.svOrlayGlory.sv, lang)}
              </p>
            </div>
            <div className="mla-elevated rounded-xl p-3">
              <p className="text-xs font-bold text-amber-400">Orlay Cards (O3–O9)</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                {loc(hero.svOrlayGlory.orlay, lang)}
              </p>
            </div>
            <div className="mla-elevated rounded-xl p-3">
              <p className="text-xs font-bold text-sky-400">Glory Gems (G8)</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                {loc(hero.svOrlayGlory.glory, lang)}
              </p>
            </div>
          </div>
        </div>

        {/* Best Partners */}
        {hero.partners.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
              {loc(UI_TEXT.bestPartnersTitle, lang)}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {hero.partners.map((p) => {
                const partner = getHeroById(p.heroId);
                if (!partner) return null;
                return (
                  <button
                    key={p.heroId}
                    type="button"
                    onClick={() => openHeroModal(partner.id)}
                    className="mla-elevated rounded-xl p-3 flex items-center gap-3 text-left hover:border-[var(--accent-gold-border)] transition cursor-pointer"
                  >
                    <HeroAvatar hero={partner} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[var(--text-primary)]">{partner.name}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                            p.type === 'meta'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-sky-500/20 text-sky-300'
                          }`}
                        >
                          {p.type === 'meta' ? 'Meta Combo' : 'Synergy'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)] line-clamp-2">
                        {loc(p.note, lang)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Meta Teams Featuring This Hero */}
        {featuredTeams.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
              {loc(UI_TEXT.metaCompsWithHero, lang)} ({featuredTeams.length})
            </h3>
            <div className="space-y-2">
              {featuredTeams.map((team) => (
                <div
                  key={team.id}
                  className="mla-elevated rounded-xl p-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <TierBadge tier={team.tier} />
                      <span className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                        {loc(team.name, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {SLOT_KEYS.map((k) => getHeroById(team.slots[k].heroId)?.name).join(' • ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      loadTeamToBuilder({
                        backTop: team.slots.backTop.heroId,
                        backBot: team.slots.backBot.heroId,
                        midTop: team.slots.midTop.heroId,
                        midBot: team.slots.midBot.heroId,
                        front: team.slots.front.heroId,
                      });
                      closeHeroModal();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold mla-pill-active cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {loc(UI_TEXT.openInBuilder, lang)}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
