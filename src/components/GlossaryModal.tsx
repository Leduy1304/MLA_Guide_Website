import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { useApp } from '../context/AppContext';
import { loc } from '../i18n/translations';

const CAT_LABELS = {
  all: { vi: 'Tất cả', en: 'All' },
  growth: { vi: 'Nâng cấp & Sao', en: 'Progression' },
  combat: { vi: 'Cơ chế chiến đấu', en: 'Combat' },
  summon: { vi: 'Triệu hồi (Oath)', en: 'Summon' },
  modes: { vi: 'Chế độ chơi', en: 'Game Modes' },
} as const;

export const GlossaryModal: React.FC = () => {
  const { lang, glossaryOpen, glossaryQuery, closeGlossary } = useApp();
  const [search, setSearch] = useState(glossaryQuery);
  const [cat, setCat] = useState<keyof typeof CAT_LABELS>('all');

  useEffect(() => {
    if (glossaryOpen) {
      setSearch(glossaryQuery);
    }
  }, [glossaryOpen, glossaryQuery]);

  useEffect(() => {
    if (!glossaryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeGlossary();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [glossaryOpen, closeGlossary]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false;
      if (!q) return true;
      const hay = [
        t.term,
        ...(t.aliases ?? []),
        t.title.vi,
        t.title.en,
        t.summary.vi,
        t.summary.en,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, cat]);

  if (!glossaryOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      style={{ backgroundColor: 'var(--backdrop)' }}
      onClick={closeGlossary}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'vi' ? 'Từ điển thuật ngữ MLA' : 'MLA Terminology Glossary'}
        onClick={(e) => e.stopPropagation()}
        className="mla-surface relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl p-5 space-y-4"
        style={{ boxShadow: 'var(--shadow-modal)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              {lang === 'vi'
                ? 'Từ Điển Thuật Ngữ MLA (Việt – Anh)'
                : 'MLA Community Glossary (VN – EN)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeGlossary}
            aria-label={lang === 'vi' ? 'Đóng từ điển' : 'Close glossary'}
            className="rounded-xl p-2 mla-pill cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'vi'
                  ? 'Tìm thuật ngữ (VD: SV30, O9, G8, A3, Primal, Fodder...)'
                  : 'Search term (e.g. SV30, O9, G8, A3, Primal, Fodder...)'
              }
              className="w-full rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm mla-elevated text-[var(--text-primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CAT_LABELS) as (keyof typeof CAT_LABELS)[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                cat === c ? 'mla-pill-active' : 'mla-pill'
              }`}
            >
              {loc(CAT_LABELS[c], lang)}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto space-y-2.5 pr-1">
          {filtered.map((item) => (
            <article key={item.id} className="mla-elevated rounded-xl p-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg px-2 py-0.5 text-xs font-extrabold bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] border border-[var(--accent-gold-border)]">
                  {item.term}
                </span>
                <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                  {loc(CAT_LABELS[item.category], lang)}
                </span>
              </div>
              <h3 className="font-bold text-sm text-[var(--text-primary)]">
                {loc(item.title, lang)}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {loc(item.summary, lang)}
              </p>
              {item.tip && (
                <p className="text-xs text-emerald-400 font-medium pt-0.5">
                  💡 {loc(item.tip, lang)}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
