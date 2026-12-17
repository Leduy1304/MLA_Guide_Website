import React from 'react';
import {
  BookOpen,
  Calculator,
  GitCompare,
  Layers,
  Moon,
  Shield,
  Sparkles,
  Star,
  Sun,
  Swords,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HEROES } from '../data/heroes';
import { MECHANICS } from '../data/mechanics';
import { META_TEAMS } from '../data/metaTeams';
import { TAB_LABELS, UI_TEXT, loc } from '../i18n/translations';
import type { AppTab } from '../types';

const TAB_ITEMS: { id: AppTab; icon: React.ReactNode }[] = [
  { id: 'heroes', icon: <Swords className="h-4 w-4" /> },
  { id: 'mechanics', icon: <Sparkles className="h-4 w-4" /> },
  { id: 'meta', icon: <Layers className="h-4 w-4" /> },
  { id: 'builder', icon: <Users className="h-4 w-4" /> },
  { id: 'my_heroes', icon: <Star className="h-4 w-4" /> },
  { id: 'artifacts', icon: <Shield className="h-4 w-4" /> },
  { id: 'compare', icon: <GitCompare className="h-4 w-4" /> },
  { id: 'calculator', icon: <Calculator className="h-4 w-4" /> },
];

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    myHeroes,
    openGlossary,
    compareIds,
  } = useApp();

  const totalSkills = HEROES.reduce((acc, h) => acc + h.skills.length, 0);
  const pveMetaCount = META_TEAMS.filter((t) => t.mode !== 'pvp').length;
  const pvpMetaCount = META_TEAMS.filter((t) => t.mode === 'pvp').length;
  const compareFilled = compareIds.filter(Boolean).length;

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-header) 92%, transparent)' }}
    >
      <div className="mx-auto max-w-[1380px] px-4 pt-3 pb-2.5">
        {/* Top Row: Brand + Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Emblem Logo */}
            <div className="h-10 w-10 rounded-xl border border-[var(--accent-gold-border)] bg-gradient-to-br from-amber-400/25 via-indigo-500/20 to-slate-900 flex items-center justify-center shadow-sm">
              <span className="text-lg font-black text-[var(--accent-gold)]">✦</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)] leading-none">
                  {loc(UI_TEXT.brandTitle, lang)}
                </h1>
                <span className="rounded-md px-1.5 py-0.5 text-[11px] font-extrabold bg-[var(--accent-gold-solid)] text-[var(--accent-gold-text)] uppercase">
                  {lang.toUpperCase()}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-muted)] tabular-nums">
                {HEROES.length} {lang === 'vi' ? 'Tướng' : 'Heroes'} • {totalSkills}{' '}
                {lang === 'vi' ? 'Kỹ năng' : 'Skills'} • {MECHANICS.length}{' '}
                {lang === 'vi' ? 'Cơ chế' : 'Mechanics'} • {pveMetaCount} PvE / {pvpMetaCount} PvP
              </p>
            </div>
          </div>

          {/* Right Controls: VI/EN, Theme Toggle, Glossary, Compare Shortcut */}
          <div className="flex flex-wrap items-center gap-2">
            {/* VI | EN Switcher */}
            <div
              role="group"
              aria-label={loc(UI_TEXT.langSwitchAria, lang)}
              className="inline-flex rounded-lg p-0.5 mla-elevated"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-[var(--accent-gold-solid)] text-[var(--accent-gold-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[var(--accent-gold-solid)] text-[var(--accent-gold-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? loc(UI_TEXT.themeLight, lang) : loc(UI_TEXT.themeDark, lang)}
              title={theme === 'dark' ? loc(UI_TEXT.themeLight, lang) : loc(UI_TEXT.themeDark, lang)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">{lang === 'vi' ? 'Sáng' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-600" />
                  <span className="hidden sm:inline">{lang === 'vi' ? 'Tối' : 'Dark'}</span>
                </>
              )}
            </button>

            {/* VN-EN Glossary Modal Trigger */}
            <button
              type="button"
              onClick={() => openGlossary('')}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border border-sky-400/40 bg-sky-500/12 text-sky-400 hover:bg-sky-500/20 transition cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{loc(UI_TEXT.glossaryBtn, lang)}</span>
            </button>

            {/* Compare Shortcut */}
            <button
              type="button"
              onClick={() => setActiveTab('compare')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                activeTab === 'compare'
                  ? 'mla-pill-active'
                  : 'border-purple-400/40 bg-purple-500/12 text-purple-300 hover:bg-purple-500/20'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              <span>
                {loc(UI_TEXT.compareBtn, lang)} ({compareFilled}/2)
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label={loc(UI_TEXT.navAria, lang)}
          className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {TAB_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-semibold transition cursor-pointer ${
                  isActive ? 'mla-pill-active shadow-sm' : 'mla-pill'
                }`}
              >
                {item.icon}
                <span>{loc(TAB_LABELS[item.id], lang)}</span>
                {item.id === 'my_heroes' && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-[var(--accent-gold-solid)] text-[var(--accent-gold-text)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                    }`}
                  >
                    {myHeroes.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
