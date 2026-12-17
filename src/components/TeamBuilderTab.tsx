import React, { useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Link2,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { HEROES, getHeroById } from '../data/heroes';
import { MECHANIC_MAP } from '../data/mechanics';
import { useApp } from '../context/AppContext';
import { UI_TEXT, loc } from '../i18n/translations';
import type { FormationSlotKey } from '../types';
import { HeroAvatar } from './HeroAvatar';
import { FactionBadge, RarityBadge, SpecialTagBadge } from './Badges';
import { analyzeTeam, getSmartSuggestions } from '../utils/resonance';
import { SLOT_KEYS, buildShareUrl } from '../utils/shareLink';
import { exportTeamAsPng } from '../utils/exportTeamPng';

export const TeamBuilderTab: React.FC = () => {
  const {
    lang,
    myHeroes,
    builderSlots,
    setBuilderSlot,
    addHeroToFirstFreeSlot,
    loadTeamToBuilder,
    clearBuilder,
    savedTeams,
    saveCurrentTeam,
    deleteSavedTeam,
    openHeroModal,
    showToast,
  } = useApp();

  const [teamName, setTeamName] = useState('');
  const [pickerSlot, setPickerSlot] = useState<FormationSlotKey | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [suggestOwnedOnly, setSuggestOwnedOnly] = useState(false);

  const slotArray = useMemo(() => SLOT_KEYS.map((k) => builderSlots[k]), [builderSlots]);
  const analysis = useMemo(() => analyzeTeam(slotArray), [slotArray]);
  const suggestions = useMemo(
    () => getSmartSuggestions(slotArray, myHeroes, suggestOwnedOnly),
    [slotArray, myHeroes, suggestOwnedOnly]
  );

  const handleShareLink = async () => {
    const url = buildShareUrl({ lang, tab: 'builder', slots: builderSlots });
    window.history.replaceState({}, '', url);
    try {
      await navigator.clipboard.writeText(url);
      showToast(lang === 'vi' ? 'Đã copy link đội hình!' : 'Copied team share link!');
    } catch {
      showToast(lang === 'vi' ? 'Đã cập nhật URL trình duyệt!' : 'Updated browser share URL!');
    }
  };

  const handleExportPng = async () => {
    const title =
      teamName.trim() ||
      (lang === 'vi' ? 'Đội Hình Tùy Chỉnh (Team Builder)' : 'Custom Formation');
    await exportTeamAsPng({
      title,
      subtitle: `${analysis.heroes.length}/5 ${lang === 'vi' ? 'Tướng' : 'Heroes'} • MLA Codex VN`,
      slots: builderSlots,
      lang,
    });
    showToast(lang === 'vi' ? 'Đã tải xuống ảnh PNG đội hình!' : 'Downloaded PNG formation card!');
  };

  const renderSlot = (slotKey: FormationSlotKey, slotLabel: string) => {
    const hero = getHeroById(builderSlots[slotKey]);
    if (!hero) {
      return (
        <button
          key={slotKey}
          type="button"
          onClick={() => {
            setPickerQuery('');
            setPickerSlot(slotKey);
          }}
          className="w-full h-[84px] rounded-xl border-2 border-dashed border-[var(--border-strong)] hover:border-[var(--accent-gold-border)] bg-[var(--bg-elevated)]/60 flex flex-col items-center justify-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{loc(UI_TEXT.addHeroSlot, lang)}</span>
          <span className="text-[10px] opacity-70">{slotLabel}</span>
        </button>
      );
    }

    return (
      <div
        key={slotKey}
        onClick={() => openHeroModal(hero.id)}
        className="w-full min-h-[84px] mla-elevated rounded-xl p-2.5 flex items-center gap-2.5 relative group cursor-pointer hover:border-[var(--accent-gold-border)] transition"
      >
        <HeroAvatar hero={hero} size="sm" />
        <div className="min-w-0 flex-1 pr-6">
          <p className="font-bold text-xs sm:text-sm text-[var(--text-primary)] truncate">
            {hero.name}
          </p>
          <p className="text-[11px] text-[var(--text-muted)] truncate">
            {slotLabel} • {hero.heroClass}
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {hero.factions.map((f) => (
              <FactionBadge key={f} faction={f} />
            ))}
            {hero.primalTag && <SpecialTagBadge label={hero.primalTag} variant="primal" />}
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setBuilderSlot(slotKey, null);
          }}
          aria-label={`Remove ${hero.name}`}
          className="absolute right-2 top-2 rounded-lg p-1 text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/15 transition cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  };

  const pickerHeroes = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return HEROES.filter((h) => {
      if (h.pveTier === 'Fodder') return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.factions.some((f) => f.toLowerCase().includes(q)) ||
        h.heroClass.toLowerCase().includes(q)
      );
    });
  }, [pickerQuery]);

  return (
    <section className="grid grid-cols-1 xl:grid-cols-[1fr_370px] gap-4 items-start">
      {/* Left Main Area */}
      <div className="space-y-4">
        {/* Formation Grid Card */}
        <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {loc(UI_TEXT.builderTitle, lang)}
            </h2>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleShareLink}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
              >
                <Link2 className="h-3.5 w-3.5" />
                {loc(UI_TEXT.shareLink, lang)}
              </button>
              <button
                type="button"
                onClick={handleExportPng}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                {loc(UI_TEXT.exportPng, lang)}
              </button>
              <button
                type="button"
                onClick={clearBuilder}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill text-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {loc(UI_TEXT.clearTeam, lang)}
              </button>
            </div>
          </div>

          {/* Save Row */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder={loc(UI_TEXT.teamNamePlaceholder, lang)}
              className="flex-1 min-w-[200px] rounded-xl px-3 py-2 text-xs sm:text-sm mla-elevated text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                saveCurrentTeam(teamName);
                setTeamName('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold mla-btn-gold cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {loc(UI_TEXT.saveTeam, lang)}
            </button>
          </div>

          {/* 3-Column 2-2-1 Formation Slots */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center pt-1">
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                {loc(UI_TEXT.slotBack, lang)}
              </p>
              {renderSlot('backTop', 'Back Top')}
              {renderSlot('backBot', 'Back Bot')}
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                {loc(UI_TEXT.slotMid, lang)}
              </p>
              {renderSlot('midTop', 'Mid Top')}
              {renderSlot('midBot', 'Mid Bot')}
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                {loc(UI_TEXT.slotFront, lang)}
              </p>
              {renderSlot('front', 'Front')}
            </div>
          </div>

          {/* Live 5-System Resonance Strip */}
          <div className="border-t border-[var(--border-subtle)] pt-3 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              {loc(UI_TEXT.liveResonance, lang)}
            </p>
            {analysis.resonances.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'vi'
                  ? 'Chọn tướng vào đội hình để tự động tính Cộng hưởng Hệ, Chaos, Astral và Primal.'
                  : 'Place heroes to evaluate Basic, Chaos, Astral, and Primal Resonances.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {analysis.resonances.map((r) => (
                  <div
                    key={r.id}
                    className={`rounded-xl px-3 py-2 text-xs border ${
                      r.active
                        ? r.tone === 'chaos'
                          ? 'bg-rose-500/12 border-rose-400/40 text-rose-200'
                          : r.tone === 'astral'
                            ? 'bg-indigo-500/14 border-indigo-400/45 text-indigo-200'
                            : 'bg-amber-500/14 border-amber-400/45 text-amber-200'
                        : 'mla-elevated text-[var(--text-muted)] opacity-70'
                    }`}
                  >
                    <p className="font-bold">{loc(r.label, lang)}</p>
                    <p className="text-[11px] opacity-90 mt-0.5">{loc(r.detail, lang)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tactical Team Analysis */}
        <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
            {loc(UI_TEXT.tacticalAnalysis, lang)}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {analysis.roles.map((r) => (
              <div
                key={r.key}
                className={`rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-2 border ${
                  r.ok
                    ? 'bg-emerald-500/12 border-emerald-400/35 text-emerald-300'
                    : 'mla-elevated text-[var(--text-muted)]'
                }`}
              >
                {r.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 opacity-50" />
                )}
                <span>{loc(r.label, lang)}</span>
              </div>
            ))}
          </div>

          {analysis.synergies.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {loc(UI_TEXT.activeSynergies, lang)} ({analysis.synergies.length})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {analysis.synergies.map((syn, idx) => (
                  <div key={idx} className="mla-elevated rounded-xl px-3 py-2 text-xs">
                    <p className="font-bold text-[var(--accent-gold)]">{syn.title}</p>
                    <p className="text-[var(--text-secondary)] mt-0.5">{loc(syn.note, lang)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {analysis.mechanicsCovered.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {loc(UI_TEXT.mechanicsCovered, lang)} ({analysis.mechanicsCovered.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.mechanicsCovered.map((m) => (
                  <span
                    key={m}
                    className="rounded-lg px-2 py-0.5 text-[11px] mla-elevated text-[var(--text-secondary)]"
                  >
                    {loc(MECHANIC_MAP[m].name, lang)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Saved Teams */}
        <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--accent-gold)]">
            {loc(UI_TEXT.savedTeamsTitle, lang)} ({savedTeams.length})
          </h3>
          {savedTeams.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">{loc(UI_TEXT.noSavedTeams, lang)}</p>
          ) : (
            <div className="space-y-2">
              {savedTeams.map((team) => (
                <div
                  key={team.id}
                  className="mla-elevated rounded-xl p-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-sm text-[var(--text-primary)]">{team.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {SLOT_KEYS.map((k) => getHeroById(team.slots[k])?.name)
                        .filter(Boolean)
                        .join(' • ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => loadTeamToBuilder(team.slots)}
                      className="rounded-lg px-3 py-1 text-xs font-bold mla-pill-active cursor-pointer"
                    >
                      {loc(UI_TEXT.loadTeam, lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSavedTeam(team.id)}
                      aria-label={`Delete ${team.name}`}
                      className="rounded-lg p-1.5 mla-pill text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar: Smart Team Suggestions */}
      <aside className="mla-surface rounded-2xl p-4 space-y-3 xl:sticky xl:top-28 xl:max-h-[calc(100vh-130px)] xl:overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[var(--accent-gold)]">
            {loc(UI_TEXT.smartSuggestions, lang)}
          </h3>
          <button
            type="button"
            onClick={() => setSuggestOwnedOnly((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer ${
              suggestOwnedOnly ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Star className={`h-3 w-3 ${suggestOwnedOnly ? 'fill-current' : ''}`} />
            {loc(UI_TEXT.myHeroesOnly, lang)}
          </button>
        </div>

        {suggestions.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">{loc(UI_TEXT.noHeroesMatch, lang)}</p>
        ) : (
          <div className="space-y-2">
            {suggestions.map(({ hero, reasons }) => (
              <div
                key={hero.id}
                className="mla-elevated rounded-xl p-2.5 flex items-center gap-2.5"
              >
                <div className="cursor-pointer" onClick={() => openHeroModal(hero.id)}>
                  <HeroAvatar hero={hero} size="sm" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openHeroModal(hero.id)}
                      className="font-bold text-xs text-[var(--text-primary)] hover:text-[var(--accent-gold)] truncate cursor-pointer"
                    >
                      {hero.name}
                    </button>
                    <RarityBadge rarity={hero.rarity} />
                  </div>
                  <div className="mt-0.5 space-y-0.5">
                    {reasons.map((rs, i) => (
                      <p key={i} className="text-[11px] text-[var(--text-muted)] truncate">
                        • {loc(rs, lang)}
                      </p>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addHeroToFirstFreeSlot(hero.id)}
                  className="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-bold mla-btn-gold cursor-pointer"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Hero Picker Modal */}
      {pickerSlot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'var(--backdrop)' }}
          onClick={() => setPickerSlot(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mla-surface w-full max-w-2xl max-h-[82vh] rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-extrabold text-base text-[var(--text-primary)]">
                {loc(UI_TEXT.addHeroSlot, lang)} ({pickerSlot})
              </h3>
              <button
                type="button"
                onClick={() => setPickerSlot(null)}
                className="rounded-lg p-1.5 mla-pill cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder={loc(UI_TEXT.searchHeroPlaceholder, lang)}
                className="w-full rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm mla-elevated text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2 pr-1">
              {pickerHeroes.map((hero) => (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => {
                    setBuilderSlot(pickerSlot, hero.id);
                    setPickerSlot(null);
                  }}
                  className="mla-elevated rounded-xl p-2.5 flex items-center gap-2.5 text-left hover:border-[var(--accent-gold-border)] transition cursor-pointer"
                >
                  <HeroAvatar hero={hero} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-[var(--text-primary)] truncate">
                        {hero.name}
                      </span>
                      <RarityBadge rarity={hero.rarity} />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {hero.factions.join(' / ')} • {hero.heroClass}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
