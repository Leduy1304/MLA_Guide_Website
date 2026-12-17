import React, { useMemo, useState } from 'react';
import { Camera, Clock, Layers, Star, Swords, Trophy, Zap } from 'lucide-react';
import { META_TEAMS } from '../data/metaTeams';
import { getHeroById } from '../data/heroes';
import { useApp } from '../context/AppContext';
import { UI_TEXT, loc } from '../i18n/translations';
import type { BudgetTier, FormationSlotKey, MetaTeamMode } from '../types';
import { HeroAvatar } from './HeroAvatar';
import { TierBadge } from './Badges';
import { SLOT_KEYS } from '../utils/shareLink';
import { exportTeamAsPng } from '../utils/exportTeamPng';

const MODE_TABS: { id: MetaTeamMode; label: { vi: string; en: string } }[] = [
  { id: 'campaign', label: { vi: 'Chiến dịch & Tháp', en: 'Campaign & Towers' } },
  { id: 'minos', label: { vi: 'Minos Trial (4 Bản đồ)', en: 'Minos Trial (4 Maps)' } },
  { id: 'guild_boss', label: { vi: 'Boss Bang hội (Hàng ngày)', en: 'Guild Boss (Daily)' } },
  { id: 'apocalypse', label: { vi: 'Bình minh Tận thế', en: 'Apocalypse Dawn' } },
  { id: 'pvp', label: { vi: 'PvP / Đấu trường', en: 'PvP / Arena' } },
];

const BUDGET_LABELS: Record<BudgetTier, { vi: string; en: string }> = {
  f2p: { vi: 'F2P / Tân thủ', en: 'F2P / Budget' },
  mid: { vi: 'Mid-Budget', en: 'Mid-Budget' },
  endgame_oc: { vi: 'Endgame / O-C', en: 'Endgame / O-C' },
  endgame_ur: { vi: 'Endgame / UR', en: 'Endgame / UR' },
};

export const MetaTeamsTab: React.FC = () => {
  const { lang, myHeroes, openHeroModal, loadTeamToBuilder, showToast } = useApp();

  const [modeTab, setModeTab] = useState<MetaTeamMode>('campaign');
  const [subFilter, setSubFilter] = useState<'ALL' | 'beginner' | 'campaign' | 'boss' | 'towers'>('ALL');
  const [budgetFilter, setBudgetFilter] = useState<'ALL' | BudgetTier>('ALL');
  const [prioritizeOwned, setPrioritizeOwned] = useState(false);

  const mySet = useMemo(() => new Set(myHeroes), [myHeroes]);

  const modeCounts = useMemo(() => {
    const map: Record<MetaTeamMode, number> = {
      campaign: 0,
      minos: 0,
      guild_boss: 0,
      apocalypse: 0,
      pvp: 0,
    };
    META_TEAMS.forEach((t) => {
      map[t.mode] += 1;
    });
    return map;
  }, []);

  const teams = useMemo(() => {
    const list = META_TEAMS.filter((t) => {
      if (t.mode !== modeTab) return false;
      if (subFilter !== 'ALL' && t.pveSubMode !== subFilter) return false;
      if (budgetFilter !== 'ALL' && t.budget !== budgetFilter) return false;
      return true;
    });

    if (!prioritizeOwned) return list;
    return [...list].sort((a, b) => {
      const ownedA = SLOT_KEYS.filter((k) => mySet.has(a.slots[k].heroId)).length;
      const ownedB = SLOT_KEYS.filter((k) => mySet.has(b.slots[k].heroId)).length;
      return ownedB - ownedA;
    });
  }, [modeTab, subFilter, budgetFilter, prioritizeOwned, mySet]);

  const handleExportPng = async (teamId: string) => {
    const team = META_TEAMS.find((t) => t.id === teamId);
    if (!team) return;
    const slots: Record<FormationSlotKey, string | null> = {
      backTop: team.slots.backTop.heroId,
      backBot: team.slots.backBot.heroId,
      midTop: team.slots.midTop.heroId,
      midBot: team.slots.midBot.heroId,
      front: team.slots.front.heroId,
    };
    await exportTeamAsPng({
      title: loc(team.name, lang),
      subtitle: `${loc(BUDGET_LABELS[team.budget], lang)}${team.relic ? ` • Relic: ${team.relic}` : ''}`,
      slots,
      lang,
    });
    showToast(lang === 'vi' ? 'Đã tải xuống ảnh PNG đội hình!' : 'Downloaded PNG formation card!');
  };

  return (
    <section className="space-y-4">
      {/* Header & Mode Sub-tabs */}
      <div className="mla-surface rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
            {loc(UI_TEXT.metaTeamsTitle, lang)}
          </h2>
          <button
            type="button"
            onClick={() => setPrioritizeOwned((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              prioritizeOwned ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${prioritizeOwned ? 'fill-current' : ''}`} />
            {loc(UI_TEXT.prioritizeOwned, lang)}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MODE_TABS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setModeTab(m.id);
                setSubFilter('ALL');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                modeTab === m.id ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              <span>{loc(m.label, lang)}</span>
              <span className="rounded-full px-1.5 py-0.2 text-[10px] bg-[var(--bg-elevated)] text-[var(--text-muted)] tabular-nums">
                {modeCounts[m.id]}
              </span>
            </button>
          ))}
        </div>

        {/* Sub Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <select
            value={subFilter}
            onChange={(e) => setSubFilter(e.target.value as typeof subFilter)}
            aria-label={lang === 'vi' ? 'Lọc theo chế độ phụ' : 'Filter sub-mode'}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
          >
            <option value="ALL">
              {lang === 'vi' ? 'Chế độ: Tất cả' : 'Sub-mode: All'}
            </option>
            <option value="beginner">{lang === 'vi' ? 'Tân thủ / F2P' : 'Beginner / F2P'}</option>
            <option value="campaign">{lang === 'vi' ? 'Chiến dịch / PvE' : 'Campaign / PvE'}</option>
            <option value="boss">{lang === 'vi' ? 'Boss / Minos Trial' : 'Boss / Minos Trial'}</option>
            <option value="towers">{lang === 'vi' ? 'Tháp Hệ' : 'Faction Towers'}</option>
          </select>

          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value as typeof budgetFilter)}
            aria-label={lang === 'vi' ? 'Lọc theo ngân sách' : 'Filter by budget'}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
          >
            <option value="ALL">
              {lang === 'vi' ? 'Mức đầu tư: Tất cả' : 'Budget: All'}
            </option>
            {(Object.keys(BUDGET_LABELS) as BudgetTier[]).map((b) => (
              <option key={b} value={b}>
                {loc(BUDGET_LABELS[b], lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Meta Team Cards */}
      <div className="space-y-4">
        {teams.map((team) => {
          const ownedCount = SLOT_KEYS.filter((k) => mySet.has(team.slots[k].heroId)).length;

          const renderSlotCard = (slotKey: FormationSlotKey) => {
            const slot = team.slots[slotKey];
            const hero = getHeroById(slot.heroId);
            if (!hero) return null;
            const isOwned = mySet.has(hero.id);

            return (
              <button
                key={slotKey}
                type="button"
                onClick={() => openHeroModal(hero.id)}
                className={`w-full mla-elevated rounded-xl p-2.5 flex items-center gap-2.5 text-left hover:border-[var(--accent-gold-border)] transition cursor-pointer ${
                  isOwned ? 'ring-1 ring-emerald-400/50' : ''
                }`}
              >
                <HeroAvatar
                  hero={hero}
                  tier={team.mode === 'pvp' ? hero.pvpTier : hero.pveTier}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs sm:text-sm text-[var(--text-primary)] truncate">
                    {hero.name}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    {loc(slot.role, lang)}
                  </p>
                </div>
              </button>
            );
          };

          return (
            <article key={team.id} className="mla-surface rounded-2xl p-4 sm:p-5 space-y-3.5">
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                    {loc(team.name, lang)}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold mla-elevated text-[var(--accent-gold)]">
                      {team.mode === 'pvp' ? (
                        <Trophy className="h-3 w-3" />
                      ) : (
                        <Swords className="h-3 w-3" />
                      )}
                      {team.mode === 'pvp' ? 'PvP' : 'PvE'}
                    </span>
                    <TierBadge tier={team.tier} />
                    <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold mla-elevated text-[var(--text-secondary)]">
                      {loc(BUDGET_LABELS[team.budget], lang)}
                    </span>
                    {team.relic && (
                      <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/35">
                        🏺 {team.relic}
                      </span>
                    )}
                  </div>
                </div>

                <span className="rounded-xl px-3 py-1 text-xs font-bold mla-elevated text-[var(--text-secondary)] tabular-nums">
                  {ownedCount}/5 {loc(UI_TEXT.ownedSlashFive, lang)}
                </span>
              </div>

              {/* Optional Stage Rule */}
              {team.stageRule && (
                <div className="rounded-xl px-3 py-2 text-xs font-medium bg-amber-500/12 border border-amber-400/35 text-amber-300 flex items-center gap-2">
                  <Zap className="h-4 w-4 shrink-0" />
                  <span>
                    <strong>{loc(UI_TEXT.stageRuleLabel, lang)}</strong> {loc(team.stageRule, lang)}
                  </span>
                </div>
              )}

              {/* 2-2-1 Back / Mid / Front Visual Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                    {loc(UI_TEXT.slotBack, lang)}
                  </p>
                  {renderSlotCard('backTop')}
                  {renderSlotCard('backBot')}
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                    {loc(UI_TEXT.slotMid, lang)}
                  </p>
                  {renderSlotCard('midTop')}
                  {renderSlotCard('midBot')}
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                    {loc(UI_TEXT.slotFront, lang)}
                  </p>
                  {renderSlotCard('front')}
                </div>
              </div>

              {/* Tactical Summary */}
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {loc(team.summary, lang)}
              </p>

              {/* Manual Timing Box */}
              {team.manualTiming && (
                <div className="rounded-xl px-3 py-2 text-xs bg-sky-500/12 border border-sky-400/35 text-sky-300 flex items-start gap-2">
                  <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>{loc(UI_TEXT.manualTimingLabel, lang)}</strong> {loc(team.manualTiming, lang)}
                  </span>
                </div>
              )}

              {/* Substitutes & Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {team.substitutes.map((sub) => {
                    const orig = getHeroById(sub.replaceHeroId);
                    if (!orig) return null;
                    return (
                      <div key={sub.replaceHeroId} className="flex flex-wrap items-center gap-1">
                        <span className="text-[var(--text-muted)] font-semibold">
                          {loc(UI_TEXT.replaceLabel, lang)} {orig.name}:
                        </span>
                        {sub.alternatives.map((altId) => {
                          const alt = getHeroById(altId);
                          if (!alt) return null;
                          return (
                            <button
                              key={altId}
                              type="button"
                              onClick={() => openHeroModal(alt.id)}
                              className="rounded-lg px-2 py-0.5 text-[11px] font-semibold mla-pill cursor-pointer"
                            >
                              {alt.name}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => handleExportPng(team.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {loc(UI_TEXT.exportPng, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      loadTeamToBuilder({
                        backTop: team.slots.backTop.heroId,
                        backBot: team.slots.backBot.heroId,
                        midTop: team.slots.midTop.heroId,
                        midBot: team.slots.midBot.heroId,
                        front: team.slots.front.heroId,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold mla-btn-gold cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {loc(UI_TEXT.openInBuilder, lang)}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
