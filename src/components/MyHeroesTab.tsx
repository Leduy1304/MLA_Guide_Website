import React, { useMemo, useRef, useState } from 'react';
import { Check, Download, Search, Star, Trash2, Upload } from 'lucide-react';
import { HEROES } from '../data/heroes';
import { useApp } from '../context/AppContext';
import { UI_TEXT, loc } from '../i18n/translations';
import type { Faction, Rarity } from '../types';
import { HeroAvatar } from './HeroAvatar';
import { FactionBadge, RarityBadge } from './Badges';

const FACTIONS_LIST: Faction[] = ['Elemental', 'Tech', 'Martial', 'Light', 'Dark', 'Order', 'Chaos', 'Astral'];

export const MyHeroesTab: React.FC = () => {
  const { lang, myHeroes, toggleMyHero, importMyHeroes, clearMyHeroes, openHeroModal, showToast } =
    useApp();

  const [search, setSearch] = useState('');
  const [factionFilter, setFactionFilter] = useState<'ALL' | Faction>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | Rarity>('ALL');
  const fileRef = useRef<HTMLInputElement>(null);

  const mySet = useMemo(() => new Set(myHeroes), [myHeroes]);

  const playableHeroes = useMemo(() => HEROES.filter((h) => h.pveTier !== 'Fodder'), []);
  const urTotal = playableHeroes.filter((h) => h.rarity === 'UR').length;
  const ssrTotal = playableHeroes.filter((h) => h.rarity === 'SSR').length;
  const urOwned = playableHeroes.filter((h) => h.rarity === 'UR' && mySet.has(h.id)).length;
  const ssrOwned = playableHeroes.filter((h) => h.rarity === 'SSR' && mySet.has(h.id)).length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return playableHeroes.filter((h) => {
      if (factionFilter !== 'ALL' && !h.factions.includes(factionFilter)) return false;
      if (rarityFilter !== 'ALL' && h.rarity !== rarityFilter) return false;
      if (q && !h.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [playableHeroes, factionFilter, rarityFilter, search]);

  const handleExportJson = () => {
    const payload = {
      app: 'MLA Codex VN',
      exportedAt: new Date().toISOString(),
      myHeroes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mla-codex-my-heroes.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'vi' ? 'Đã xuất file Backup JSON!' : 'Exported JSON backup!');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : parsed?.myHeroes;
      if (Array.isArray(list)) {
        importMyHeroes(list);
        showToast(lang === 'vi' ? 'Đã khôi phục danh sách tướng!' : 'Imported hero roster!');
      } else {
        showToast(lang === 'vi' ? 'File JSON không hợp lệ.' : 'Invalid JSON backup file.');
      }
    } catch {
      showToast(lang === 'vi' ? 'Không đọc được file JSON.' : 'Could not parse JSON file.');
    }
    e.target.value = '';
  };

  return (
    <section className="space-y-4">
      {/* Header & Summary Stats */}
      <div className="mla-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {loc(UI_TEXT.myHeroesTitle, lang)}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === 'vi'
                ? 'Đánh dấu tướng bạn đang có để lọc nhanh trong Thư viện, Đội hình Meta và Gợi ý Team Builder.'
                : 'Mark heroes you own to filter Heroes, Meta Teams, and Smart Team Suggestions.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {loc(UI_TEXT.exportBackup, lang)}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              {loc(UI_TEXT.importBackup, lang)}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            {myHeroes.length > 0 && (
              <button
                type="button"
                onClick={clearMyHeroes}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold mla-pill text-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {loc(UI_TEXT.clearAllOwned, lang)}
              </button>
            )}
          </div>
        </div>

        {/* Stat Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="mla-elevated rounded-xl p-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {loc(UI_TEXT.ownedTotal, lang)}
            </span>
            <span className="text-lg font-extrabold text-[var(--accent-gold)] tabular-nums">
              {myHeroes.length} / {playableHeroes.length}
            </span>
          </div>
          <div className="mla-elevated rounded-xl p-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400">UR Heroes</span>
            <span className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
              {urOwned} / {urTotal}
            </span>
          </div>
          <div className="mla-elevated rounded-xl p-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-purple-400">SSR Heroes</span>
            <span className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
              {ssrOwned} / {ssrTotal}
            </span>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={loc(UI_TEXT.searchHeroPlaceholder, lang)}
              className="w-full rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm mla-elevated text-[var(--text-primary)] focus:outline-none"
            />
          </div>

          <select
            value={factionFilter}
            onChange={(e) => setFactionFilter(e.target.value as 'ALL' | Faction)}
            className="rounded-xl px-3 py-2 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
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
            className="rounded-xl px-3 py-2 text-xs font-semibold mla-elevated text-[var(--text-primary)] cursor-pointer"
          >
            <option value="ALL">
              {loc(UI_TEXT.filterRarity, lang)}: {loc(UI_TEXT.all, lang)}
            </option>
            <option value="UR">UR</option>
            <option value="SSR">SSR</option>
          </select>
        </div>
      </div>

      {/* Fast Toggle Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filtered.map((hero) => {
          const owned = mySet.has(hero.id);
          return (
            <div
              key={hero.id}
              onClick={() => toggleMyHero(hero.id)}
              className={`rounded-2xl p-3 flex items-center justify-between gap-3 border transition cursor-pointer ${
                owned
                  ? 'mla-pill-active'
                  : 'mla-surface hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    openHeroModal(hero.id);
                  }}
                >
                  <HeroAvatar hero={hero} size="sm" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-[var(--text-primary)] truncate">
                      {hero.name}
                    </span>
                    <RarityBadge rarity={hero.rarity} />
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {hero.factions.map((f) => (
                      <FactionBadge key={f} faction={f} />
                    ))}
                  </div>
                </div>
              </div>

              <span
                className={`shrink-0 h-8 w-8 rounded-xl flex items-center justify-center border ${
                  owned
                    ? 'bg-[var(--accent-gold-solid)] text-[var(--accent-gold-text)] border-transparent'
                    : 'mla-elevated text-[var(--text-muted)]'
                }`}
              >
                {owned ? <Check className="h-4 w-4" /> : <Star className="h-4 w-4" />}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
