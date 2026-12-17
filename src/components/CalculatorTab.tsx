import React, { useMemo, useState } from 'react';
import { Calculator, Gem, Sparkles, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_TEXT, loc } from '../i18n/translations';
import { TermBadge } from './Badges';

// Authentic MLA Soul Vessel cost approximation per level band
function calcSoulVesselCost(current: number, target: number) {
  let valor = 0; // 1-10
  let signet = 0; // 11-20
  let meteor = 0; // 21-30
  let ancientLens = 0; // 31-40 (O/C/A & UR)

  for (let lv = current + 1; lv <= target; lv++) {
    if (lv <= 10) valor += 10 + (lv - 1) * 2;
    else if (lv <= 20) signet += 10 + (lv - 11) * 2;
    else if (lv <= 30) meteor += lv <= 25 ? 20 : lv <= 28 ? 30 : 45;
    else ancientLens += lv <= 35 ? 40 : 60;
  }
  return { valor, signet, meteor, ancientLens };
}

const STAR_TIERS = [
  { id: '5s', label: '5★', copiesNormal: 1, copiesOca: 1, fodder6: 0, fodder8: 0 },
  { id: '6s', label: '6★ (1★ đỏ)', copiesNormal: 2, copiesOca: 2, fodder6: 0, fodder8: 0 },
  { id: '7s', label: '7★ (2★ đỏ)', copiesNormal: 2, copiesOca: 4, fodder6: 2, fodder8: 0 },
  { id: '8s', label: '8★ (3★ đỏ)', copiesNormal: 4, copiesOca: 6, fodder6: 2, fodder8: 0 },
  { id: '9s', label: '9★ (4★ đỏ)', copiesNormal: 4, copiesOca: 8, fodder6: 2, fodder8: 1 },
  { id: '10s', label: '10★ (5★ đỏ)', copiesNormal: 4, copiesOca: 10, fodder6: 2, fodder8: 2 },
  { id: 'A0', label: 'A0 (Thức tỉnh)', copiesNormal: 8, copiesOca: 14, fodder6: 2, fodder8: 2 },
  { id: 'A1', label: 'A1', copiesNormal: 10, copiesOca: 16, fodder6: 2, fodder8: 2 },
  { id: 'A2', label: 'A2 (Mở Glory)', copiesNormal: 12, copiesOca: 18, fodder6: 2, fodder8: 2 },
  { id: 'A3', label: 'A3 (Mở Pet)', copiesNormal: 14, copiesOca: 20, fodder6: 2, fodder8: 2 },
  { id: 'A6', label: 'A6', copiesNormal: 20, copiesOca: 26, fodder6: 2, fodder8: 2 },
  { id: 'A8', label: 'A8 (Max Sao)', copiesNormal: 24, copiesOca: 30, fodder6: 2, fodder8: 2 },
];

export const CalculatorTab: React.FC = () => {
  const { lang } = useApp();

  // 1. Soul Vessel State
  const [svHeroType, setSvHeroType] = useState<'normal' | 'oca_ur'>('oca_ur');
  const [svCurrent, setSvCurrent] = useState(0);
  const [svTarget, setSvTarget] = useState(30);

  const maxSv = svHeroType === 'normal' ? 30 : 40;
  const effectiveSvTarget = Math.min(maxSv, Math.max(svCurrent, svTarget));
  const svCost = useMemo(
    () => calcSoulVesselCost(svCurrent, effectiveSvTarget),
    [svCurrent, effectiveSvTarget]
  );

  // 2. Orlay & Glory State
  const [orlayCur, setOrlayCur] = useState(0);
  const [orlayTarget, setOrlayTarget] = useState(9);
  const [gloryCur, setGloryCur] = useState(0);
  const [gloryTarget, setGloryTarget] = useState(8);

  const orlayNeeded = Math.max(0, orlayTarget - orlayCur);
  const gloryNeeded = Math.max(0, gloryTarget - gloryCur);

  // 3. Star-Up & Oath Planner
  const [oathType, setOathType] = useState<'normal' | 'oca' | 'ur'>('ur');
  const [starCurIdx, setStarCurIdx] = useState(0);
  const [starTargetIdx, setStarTargetIdx] = useState(9); // A3
  const [avgPullsPerCopy, setAvgPullsPerCopy] = useState(45);

  const starCalc = useMemo(() => {
    const cur = STAR_TIERS[starCurIdx];
    const tgt = STAR_TIERS[Math.max(starCurIdx, starTargetIdx)];
    const curCopies = oathType === 'normal' ? cur.copiesNormal : cur.copiesOca;
    const tgtCopies = oathType === 'normal' ? tgt.copiesNormal : tgt.copiesOca;
    const copiesNeeded = Math.max(0, tgtCopies - curCopies);

    const fodder6Needed =
      oathType === 'normal' ? Math.max(0, tgt.fodder6 - cur.fodder6) : 0;
    const fodder8Needed =
      oathType === 'normal' ? Math.max(0, tgt.fodder8 - cur.fodder8) : 0;

    const scrollsNeeded = oathType === 'normal' ? 0 : copiesNeeded * avgPullsPerCopy;
    const diamondsEquiv =
      oathType === 'oca'
        ? scrollsNeeded * 500
        : oathType === 'ur'
          ? scrollsNeeded * 500
          : copiesNeeded * 12500;

    return { copiesNeeded, fodder6Needed, fodder8Needed, scrollsNeeded, diamondsEquiv };
  }, [oathType, starCurIdx, starTargetIdx, avgPullsPerCopy]);

  return (
    <section className="space-y-4">
      <div className="mla-surface rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] flex items-center gap-2">
            <Calculator className="h-5 w-5 text-[var(--accent-gold)]" />
            {loc(UI_TEXT.calculatorTitle, lang)}
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {lang === 'vi'
              ? 'Ước tính nhanh nguyên liệu cần tích cho Soul Vessel (SV), Orlay, Glory Gems và Cuộn Sacred / Eternal Oath.'
              : 'Plan materials needed for Soul Vessel (SV), Orlay, Glory Gems, and Sacred / Eternal Oath summons.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <TermBadge term="SV30 / SV40" query="SV" />
          <TermBadge term="O9" query="Orlay" />
          <TermBadge term="Sacred / Eternal Oath" query="Sacred" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Card 1: Soul Vessel */}
        <article className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm sm:text-base text-[var(--accent-gold)]">
              1. Soul Vessel (SV 0 → {maxSv})
            </h3>
            <Sparkles className="h-4 w-4 text-rose-400" />
          </div>

          <div className="inline-flex w-full rounded-xl p-0.5 mla-elevated text-xs">
            <button
              type="button"
              onClick={() => {
                setSvHeroType('normal');
                if (svTarget > 30) setSvTarget(30);
                if (svCurrent > 30) setSvCurrent(30);
              }}
              className={`flex-1 rounded-lg py-1.5 font-semibold cursor-pointer ${
                svHeroType === 'normal' ? 'mla-pill-active' : 'text-[var(--text-muted)]'
              }`}
            >
              {lang === 'vi' ? 'SSR Thường (Max 30)' : 'Normal SSR (Max 30)'}
            </button>
            <button
              type="button"
              onClick={() => setSvHeroType('oca_ur')}
              className={`flex-1 rounded-lg py-1.5 font-semibold cursor-pointer ${
                svHeroType === 'oca_ur' ? 'mla-pill-active' : 'text-[var(--text-muted)]'
              }`}
            >
              O/C/A & UR (Max 40)
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>{lang === 'vi' ? 'Cấp SV hiện tại:' : 'Current SV:'}</span>
                <span className="text-[var(--accent-gold)] tabular-nums">SV{svCurrent}</span>
              </div>
              <input
                type="range"
                min={0}
                max={maxSv}
                value={svCurrent}
                onChange={(e) => setSvCurrent(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>{lang === 'vi' ? 'Mục tiêu SV:' : 'Target SV:'}</span>
                <span className="text-[var(--accent-gold)] tabular-nums">SV{effectiveSvTarget}</span>
              </div>
              <input
                type="range"
                min={0}
                max={maxSv}
                value={effectiveSvTarget}
                onChange={(e) => setSvTarget(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
            <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
              <span className="text-sky-300 font-medium">Emblem of Valor (SV 1–10)</span>
              <strong className="tabular-nums">{svCost.valor}</strong>
            </div>
            <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
              <span className="text-amber-300 font-medium">Soul Signet (SV 11–20)</span>
              <strong className="tabular-nums">{svCost.signet}</strong>
            </div>
            <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
              <span className="text-rose-400 font-medium">Soul Meteor (SV 21–30)</span>
              <strong className="tabular-nums">{svCost.meteor}</strong>
            </div>
            {svHeroType === 'oca_ur' && (
              <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
                <span className="text-purple-300 font-medium">Ancient Lens (SV 31–40)</span>
                <strong className="tabular-nums">{svCost.ancientLens}</strong>
              </div>
            )}
          </div>
        </article>

        {/* Card 2: Orlay & Glory Gems */}
        <article className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm sm:text-base text-[var(--accent-gold)]">
              2. Orlay (O9) & Glory Gems (G8)
            </h3>
            <Gem className="h-4 w-4 text-sky-400" />
          </div>

          <div className="space-y-3 text-xs">
            <div className="mla-elevated rounded-xl p-3 space-y-2">
              <p className="font-bold text-amber-400">
                Orlay Cards ({orlayCur} → {Math.max(orlayCur, orlayTarget)})
              </p>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)] block">
                    {lang === 'vi' ? 'Hiện tại' : 'Current'}
                  </span>
                  <select
                    value={orlayCur}
                    onChange={(e) => setOrlayCur(Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1.5 mla-surface text-[var(--text-primary)]"
                  >
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i} value={i}>
                        O{i}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)] block">
                    {lang === 'vi' ? 'Mục tiêu' : 'Target'}
                  </span>
                  <select
                    value={Math.max(orlayCur, orlayTarget)}
                    onChange={(e) => setOrlayTarget(Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1.5 mla-surface text-[var(--text-primary)]"
                  >
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i} value={i} disabled={i < orlayCur}>
                        O{i}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="text-[var(--text-secondary)] pt-1">
                {lang === 'vi' ? 'Số thẻ Orlay riêng cần:' : 'Exclusive Orlay cards needed:'}{' '}
                <strong className="text-[var(--accent-gold)] tabular-nums">{orlayNeeded}</strong>{' '}
                (≈ {orlayNeeded * 10000} Lunomancy)
              </p>
            </div>

            <div className="mla-elevated rounded-xl p-3 space-y-2">
              <p className="font-bold text-sky-400">
                Glory Gems ({gloryCur} → {Math.max(gloryCur, gloryTarget)})
              </p>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)] block">
                    {lang === 'vi' ? 'Hiện tại' : 'Current'}
                  </span>
                  <select
                    value={gloryCur}
                    onChange={(e) => setGloryCur(Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1.5 mla-surface text-[var(--text-primary)]"
                  >
                    {Array.from({ length: 9 }, (_, i) => (
                      <option key={i} value={i}>
                        G{i}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)] block">
                    {lang === 'vi' ? 'Mục tiêu' : 'Target'}
                  </span>
                  <select
                    value={Math.max(gloryCur, gloryTarget)}
                    onChange={(e) => setGloryTarget(Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-1.5 mla-surface text-[var(--text-primary)]"
                  >
                    {Array.from({ length: 9 }, (_, i) => (
                      <option key={i} value={i} disabled={i < gloryCur}>
                        G{i}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="text-[var(--text-secondary)] pt-1">
                {lang === 'vi' ? 'Số viên Glory Gem cần:' : 'Glory Gems needed:'}{' '}
                <strong className="text-sky-400 tabular-nums">{gloryNeeded}</strong>{' '}
                (≈ {gloryNeeded * 5000} Glory Boxes / Essence)
              </p>
            </div>
          </div>
        </article>

        {/* Card 3: Star-Up & Sacred/Eternal Oath */}
        <article className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm sm:text-base text-[var(--accent-gold)]">
              3. {lang === 'vi' ? 'Nâng Sao & Quay Oath' : 'Star-Up & Oath Planner'}
            </h3>
            <Star className="h-4 w-4 text-amber-400" />
          </div>

          <div className="inline-flex w-full rounded-xl p-0.5 mla-elevated text-xs">
            {([
              { id: 'normal', label: 'SSR' },
              { id: 'oca', label: 'O/C/A' },
              { id: 'ur', label: 'UR' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setOathType(t.id)}
                className={`flex-1 rounded-lg py-1.5 font-semibold cursor-pointer ${
                  oathType === t.id ? 'mla-pill-active' : 'text-[var(--text-muted)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">
                {lang === 'vi' ? 'Sao hiện tại' : 'Current Star'}
              </span>
              <select
                value={starCurIdx}
                onChange={(e) => setStarCurIdx(Number(e.target.value))}
                className="w-full rounded-lg px-2 py-1.5 mla-elevated text-[var(--text-primary)]"
              >
                {STAR_TIERS.map((s, idx) => (
                  <option key={s.id} value={idx}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">
                {lang === 'vi' ? 'Mục tiêu' : 'Target Star'}
              </span>
              <select
                value={Math.max(starCurIdx, starTargetIdx)}
                onChange={(e) => setStarTargetIdx(Number(e.target.value))}
                className="w-full rounded-lg px-2 py-1.5 mla-elevated text-[var(--text-primary)]"
              >
                {STAR_TIERS.map((s, idx) => (
                  <option key={s.id} value={idx} disabled={idx < starCurIdx}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {oathType !== 'normal' && (
            <div className="text-xs">
              <div className="flex justify-between font-semibold mb-1">
                <span>{lang === 'vi' ? 'Tỷ lệ trung bình / 1 bản copy:' : 'Avg pulls per copy:'}</span>
                <span className="text-[var(--accent-gold)] tabular-nums">{avgPullsPerCopy}</span>
              </div>
              <input
                type="range"
                min={30}
                max={65}
                value={avgPullsPerCopy}
                onChange={(e) => setAvgPullsPerCopy(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
            <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
              <span className="text-[var(--text-secondary)]">
                {lang === 'vi' ? 'Bản sao (Copies) còn thiếu:' : 'Hero copies needed:'}
              </span>
              <strong className="text-[var(--accent-gold)] tabular-nums">{starCalc.copiesNeeded}</strong>
            </div>
            {oathType === 'normal' ? (
              <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
                <span className="text-[var(--text-secondary)]">
                  {lang === 'vi' ? 'Phôi (6★ / 8★ SR) cần:' : 'Fodder (6★ / 8★) needed:'}
                </span>
                <strong className="tabular-nums">
                  {starCalc.fodder6Needed}× 6★ + {starCalc.fodder8Needed}× 8★
                </strong>
              </div>
            ) : (
              <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
                <span className="text-[var(--text-secondary)]">
                  {oathType === 'ur' ? 'Eternal Scrolls' : 'Sacred Scrolls'} (~{avgPullsPerCopy}/copy):
                </span>
                <strong className="text-amber-300 tabular-nums">{starCalc.scrollsNeeded}</strong>
              </div>
            )}
            <div className="mla-elevated rounded-xl px-3 py-2 flex justify-between">
              <span className="text-[var(--text-secondary)]">
                {lang === 'vi' ? 'Quy đổi Kim cương ước tính:' : 'Est. Diamond equivalent:'}
              </span>
              <strong className="text-sky-300 tabular-nums">
                {starCalc.diamondsEquiv.toLocaleString()} 💎
              </strong>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
