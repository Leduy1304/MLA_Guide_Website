import React from 'react';
import { BookOpen } from 'lucide-react';
import type { Faction, HeroClass, Rarity, Tier } from '../types';
import { useApp } from '../context/AppContext';

export const FACTION_COLORS: Record<
  Faction,
  { dot: string; bg: string; border: string; text: string; gradFrom: string; gradTo: string }
> = {
  Elemental: {
    dot: '#22c55e',
    bg: 'rgba(34, 197, 94, 0.14)',
    border: 'rgba(34, 197, 94, 0.4)',
    text: '#4ade80',
    gradFrom: '#16a34a',
    gradTo: '#065f46',
  },
  Tech: {
    dot: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.42)',
    text: '#7dd3fc',
    gradFrom: '#0284c7',
    gradTo: '#1e3a8a',
  },
  Martial: {
    dot: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.14)',
    border: 'rgba(244, 63, 94, 0.42)',
    text: '#fda4af',
    gradFrom: '#e11d48',
    gradTo: '#7f1d1d',
  },
  Light: {
    dot: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.14)',
    border: 'rgba(251, 191, 36, 0.45)',
    text: '#fde68a',
    gradFrom: '#f59e0b',
    gradTo: '#92400e',
  },
  Dark: {
    dot: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.15)',
    border: 'rgba(168, 85, 247, 0.45)',
    text: '#d8b4fe',
    gradFrom: '#9333ea',
    gradTo: '#4c1d95',
  },
  Order: {
    dot: '#facc15',
    bg: 'rgba(250, 204, 21, 0.14)',
    border: 'rgba(250, 204, 21, 0.46)',
    text: '#fef08a',
    gradFrom: '#eab308',
    gradTo: '#713f12',
  },
  Chaos: {
    dot: '#fb7185',
    bg: 'rgba(251, 113, 133, 0.15)',
    border: 'rgba(251, 113, 133, 0.45)',
    text: '#fda4af',
    gradFrom: '#e11d48',
    gradTo: '#831843',
  },
  Astral: {
    dot: '#818cf8',
    bg: 'rgba(129, 140, 248, 0.16)',
    border: 'rgba(129, 140, 248, 0.46)',
    text: '#c7d2fe',
    gradFrom: '#6366f1',
    gradTo: '#312e81',
  },
};

export function getTierClass(tier: Tier): string {
  switch (tier) {
    case 'S+':
      return 'tier-Splus';
    case 'S':
      return 'tier-S';
    case 'A':
      return 'tier-A';
    case 'B':
      return 'tier-B';
    case 'C':
      return 'tier-C';
    case 'D':
      return 'tier-D';
    case '?':
      return 'tier-New';
    case 'Fodder':
      return 'tier-Fodder';
  }
}

export const TierBadge: React.FC<{ tier: Tier; size?: 'sm' | 'md' }> = ({ tier, size = 'sm' }) => {
  const cls = getTierClass(tier);
  const label = tier === 'Fodder' ? 'Phôi' : tier;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md font-extrabold tracking-tight ${cls} ${
        size === 'md' ? 'px-2.5 py-0.5 text-sm' : 'px-1.5 py-0.5 text-[11px] leading-none'
      }`}
    >
      {label}
    </span>
  );
};

export const RarityBadge: React.FC<{ rarity: Rarity }> = ({ rarity }) => {
  const styles: Record<Rarity, string> = {
    UR: 'rarity-UR bg-amber-500/20 text-amber-300 border-amber-400/50',
    SSR: 'rarity-SSR bg-purple-500/18 text-purple-300 border-purple-400/40',
    SR: 'rarity-SR bg-sky-500/15 text-sky-300 border-sky-400/35',
    R: 'rarity-R bg-slate-500/20 text-slate-300 border-slate-400/35',
  };
  return (
    <span
      className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${styles[rarity]}`}
    >
      {rarity}
    </span>
  );
};

export const FactionBadge: React.FC<{ faction: Faction }> = ({ faction }) => {
  const c = FACTION_COLORS[faction];
  return (
    <span
      className="faction-badge inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold border"
      style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.dot }} />
      {faction}
    </span>
  );
};

export const ClassBadge: React.FC<{ heroClass: HeroClass }> = ({ heroClass }) => (
  <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium mla-elevated text-[var(--text-secondary)]">
    {heroClass}
  </span>
);

export const SpecialTagBadge: React.FC<{ label: string; variant: 'primal' | 'legion' | 'hybrid' }> = ({
  label,
  variant,
}) => {
  const cls =
    variant === 'primal'
      ? 'bg-pink-500/15 text-pink-300 border-pink-400/45'
      : variant === 'legion'
        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/45'
        : 'bg-amber-500/15 text-amber-300 border-amber-400/40';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold border ${cls}`}>
      <span>✦</span>
      {label}
    </span>
  );
};

export const TermBadge: React.FC<{ term: string; query?: string }> = ({ term, query }) => {
  const { openGlossary } = useApp();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        openGlossary(query ?? term);
      }}
      title={`Tra cứu thuật ngữ: ${term}`}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold border border-[var(--accent-gold-border)] bg-[var(--accent-gold-bg)] text-[var(--accent-gold)] hover:brightness-110 transition cursor-pointer"
    >
      <BookOpen className="h-3 w-3" />
      {term}
    </button>
  );
};
