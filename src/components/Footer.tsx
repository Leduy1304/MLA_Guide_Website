import React from 'react';
import { BookOpen, Calculator, GitCompare, Layers, Swords } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HEROES } from '../data/heroes';
import { UI_TEXT, loc } from '../i18n/translations';

export const Footer: React.FC = () => {
  const { lang, setActiveTab, openGlossary } = useApp();

  return (
    <footer className="mt-10 border-t border-[var(--border-subtle)] bg-[var(--bg-header)]">
      <div className="mx-auto max-w-[1380px] px-4 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-[var(--accent-gold)]">✦ MLA Codex VN</span>
            <span className="text-xs text-[var(--text-muted)]">
              • {HEROES.length} {lang === 'vi' ? 'Tướng Meta & Dữ liệu 2026' : 'Heroes & 2026 Data'}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] max-w-2xl">
            {loc(UI_TEXT.footerDisclaimer, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('heroes')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
          >
            <Swords className="h-3.5 w-3.5" />
            {lang === 'vi' ? 'Tướng' : 'Heroes'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('meta')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5" />
            Meta
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('compare')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
          >
            <GitCompare className="h-3.5 w-3.5" />
            {lang === 'vi' ? 'So sánh' : 'Compare'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
          >
            <Calculator className="h-3.5 w-3.5" />
            {lang === 'vi' ? 'Tính tài nguyên' : 'Calculator'}
          </button>
          <button
            type="button"
            onClick={() => openGlossary('')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold mla-pill-active cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {loc(UI_TEXT.glossaryBtn, lang)}
          </button>
        </div>
      </div>
    </footer>
  );
};
