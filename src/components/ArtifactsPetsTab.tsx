import React, { useState } from 'react';
import { Crown, Flame, Shield, Sparkles } from 'lucide-react';
import {
  ANCIENT_RELICS,
  ARTIFACTS,
  BUILD_PRIORITY_GUIDE_2026,
  PETS_EIDOLONS,
  RESONANCE_SYSTEMS,
} from '../data/artifactsPets';
import { getHeroById } from '../data/heroes';
import { useApp } from '../context/AppContext';
import { loc } from '../i18n/translations';
import { ClassBadge, TermBadge } from './Badges';

type SubTab = 'artifacts' | 'relics' | 'pets' | 'resonances';

export const ArtifactsPetsTab: React.FC = () => {
  const { lang, openHeroModal } = useApp();
  const [subTab, setSubTab] = useState<SubTab>('artifacts');
  const [artifactCat, setArtifactCat] = useState<'ALL' | 'Basic' | 'Sacred' | 'Glory'>('ALL');

  const filteredArtifacts = ARTIFACTS.filter(
    (a) => artifactCat === 'ALL' || a.category === artifactCat
  );

  return (
    <section className="space-y-4">
      {/* Sub-navigation */}
      <div className="mla-surface rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('artifacts')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === 'artifacts' ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            {lang === 'vi' ? `Bảo vật (${ARTIFACTS.length})` : `Artifacts (${ARTIFACTS.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('relics')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === 'relics' ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            {lang === 'vi'
              ? `Cổ vật / Ancient Relics (${ANCIENT_RELICS.length})`
              : `Ancient Relics (${ANCIENT_RELICS.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('pets')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === 'pets' ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Crown className="h-3.5 w-3.5" />
            {lang === 'vi'
              ? `Thú cưng & Eidolon (${PETS_EIDOLONS.length})`
              : `Pets & Eidolon (${PETS_EIDOLONS.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('resonances')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === 'resonances' ? 'mla-pill-active' : 'mla-pill'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {lang === 'vi'
              ? `Cộng hưởng (${RESONANCE_SYSTEMS.length} hệ)`
              : `Resonances (${RESONANCE_SYSTEMS.length} Systems)`}
          </button>
        </div>

        <TermBadge term="Eidolon" query="Eidolon" />
      </div>

      {/* 1. ARTIFACTS */}
      {subTab === 'artifacts' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'Basic', 'Sacred', 'Glory'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setArtifactCat(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  artifactCat === cat ? 'mla-pill-active' : 'mla-pill'
                }`}
              >
                {cat === 'ALL'
                  ? `${lang === 'vi' ? 'Tất cả' : 'All'} (${ARTIFACTS.length})`
                  : `${cat} (${ARTIFACTS.filter((a) => a.category === cat).length})`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredArtifacts.map((art) => (
              <article key={art.id} className="mla-surface rounded-2xl p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold text-sm sm:text-base text-[var(--text-primary)]">
                    {loc(art.name, lang)}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        art.category === 'Glory'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                          : art.category === 'Sacred'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-400/40'
                            : 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                      }`}
                    >
                      {art.category}
                    </span>
                    {art.classRestriction && <ClassBadge heroClass={art.classRestriction} />}
                  </div>
                </div>

                {art.unlockInfo && (
                  <p className="text-[11px] font-semibold text-amber-400">
                    🔓 {loc(art.unlockInfo, lang)}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {loc(art.effect, lang)}
                </p>

                <p className="text-xs font-semibold text-[var(--accent-gold)]">
                  ★ {loc(art.breakpoint, lang)}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-[var(--text-muted)]">
                    {lang === 'vi' ? 'Hợp nhất:' : 'Best on:'}
                  </span>
                  {art.bestHeroIds.map((hid) => {
                    const h = getHeroById(hid);
                    if (!h) return null;
                    return (
                      <button
                        key={hid}
                        type="button"
                        onClick={() => openHeroModal(h.id)}
                        className="rounded-lg px-2 py-0.5 text-[11px] font-semibold mla-pill cursor-pointer"
                      >
                        {h.name}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 2. ANCIENT RELICS */}
      {subTab === 'relics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ANCIENT_RELICS.map((relic) => (
            <article key={relic.id} className="mla-surface rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-sm sm:text-base text-[var(--text-primary)]">
                  {loc(relic.name, lang)}
                </h3>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      relic.type === 'Epic'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {relic.type}
                  </span>
                  {relic.energyCost !== undefined && (
                    <span className="rounded-md px-2 py-0.5 text-[11px] font-bold mla-elevated text-[var(--text-muted)] tabular-nums">
                      ⚡ {relic.energyCost} Energy
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {loc(relic.effect, lang)}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* 3. PETS & EIDOLONS */}
      {subTab === 'pets' && (
        <div className="space-y-4">
          <div className="mla-surface rounded-2xl p-4 text-xs sm:text-sm text-[var(--text-secondary)] space-y-1.5">
            <p className="font-extrabold text-[var(--accent-gold)]">
              {lang === 'vi'
                ? 'Hướng dẫn Hệ thống Eidolon (Mở ở Campaign 54-45 • Yêu cầu Tướng A3)'
                : 'Eidolon System Guide (Unlocks at Campaign 54-45 • Requires A3 Hero)'}
            </p>
            <p>
              {lang === 'vi'
                ? '6 Bậc: Advanced → Rare (Mở Infusion) → Epic (+10 giới hạn Energy) → Legendary → Mythic (Mở chiêu độc quyền) → Ultra. Ưu tiên nâng 3 Pet Legendary + 2 Epic cùng lúc trước, sau đó dung hợp (Infusion): Griffin + Moonwolf | Ninetails + Ferret | Stag + Sandram.'
                : '6 Tiers: Advanced → Rare (Infusion) → Epic (+10 Energy Cap) → Legendary → Mythic (New Skill) → Ultra. Upgrade 3 Legendaries + 2 Epics together first, then Infuse matching pairs.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {PETS_EIDOLONS.map((pet) => (
              <article key={pet.id} className="mla-surface rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-[var(--text-primary)]">
                      {loc(pet.name, lang)}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{loc(pet.role, lang)}</p>
                  </div>
                  <span
                    className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold ${
                      pet.rarity === 'Legendary'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/45'
                        : pet.rarity === 'Epic'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-400/40'
                          : 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                    }`}
                  >
                    {pet.rarity}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {loc(pet.effect, lang)}
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-[var(--text-muted)]">
                    {lang === 'vi' ? 'Tướng phù hợp:' : 'Best on:'}
                  </span>
                  {pet.bestHeroIds.map((hid) => {
                    const h = getHeroById(hid);
                    if (!h) return null;
                    return (
                      <button
                        key={hid}
                        type="button"
                        onClick={() => openHeroModal(h.id)}
                        className="rounded-lg px-2 py-0.5 text-[11px] font-semibold mla-pill cursor-pointer"
                      >
                        {h.name}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 4. RESONANCES */}
      {subTab === 'resonances' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {RESONANCE_SYSTEMS.map((res) => (
              <article key={res.id} className="mla-surface rounded-2xl p-4 space-y-2.5">
                <h3 className="font-extrabold text-sm sm:text-base text-[var(--accent-gold)]">
                  {loc(res.name, lang)}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{loc(res.trigger, lang)}</p>
                <ul className="space-y-1.5 pt-1">
                  {res.tiers.map((t, i) => (
                    <li
                      key={i}
                      className="mla-elevated rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)]"
                    >
                      {loc(t, lang)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h3 className="font-extrabold text-sm sm:text-base text-[var(--accent-gold)]">
              {loc(BUILD_PRIORITY_GUIDE_2026.title, lang)}
            </h3>
            <div className="space-y-2">
              {BUILD_PRIORITY_GUIDE_2026.items.map((item, idx) => (
                <p
                  key={idx}
                  className="mla-elevated rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                >
                  {loc(item, lang)}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
