import React, { useEffect, useState } from 'react';
import type { Hero, Tier } from '../types';
import { FACTION_COLORS, getTierClass } from './Badges';

interface HeroAvatarProps {
  hero: Hero;
  tier?: Tier;
  size?: 'sm' | 'md' | 'lg';
  showTier?: boolean;
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  hero,
  tier,
  size = 'md',
  showTier = true,
}) => {
  const activeTier = tier ?? hero.pveTier;
  const f1 = FACTION_COLORS[hero.factions[0]];
  const f2 = FACTION_COLORS[hero.factions[1] ?? hero.factions[0]];

  const imgSrc = hero.imageUrl ?? `${import.meta.env.BASE_URL}images/heroes/${hero.id}.webp`;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imgSrc]);

  const initials = hero.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const dim =
    size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-20 w-20' : 'h-[60px] w-[60px]';

  const frameBorder =
    hero.rarity === 'UR'
      ? 'border-amber-400 shadow-[0_0_12px_rgba(245,184,46,0.28)]'
      : hero.rarity === 'SSR'
        ? 'border-purple-400/75'
        : hero.rarity === 'SR'
          ? 'border-sky-400/70'
          : 'border-slate-500/70';

  const tierLabel = activeTier === 'Fodder' ? 'SR/R' : activeTier;

  return (
    <div className={`relative shrink-0 ${dim} select-none`}>
      <div
        className={`h-full w-full rounded-xl border-2 overflow-hidden flex items-center justify-center relative ${frameBorder}`}
        style={{
          background: `linear-gradient(135deg, ${f1.gradFrom} 0%, ${f2.gradTo} 100%)`,
        }}
      >
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={hero.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover relative z-10"
          />
        ) : (
          <>
            {/* Subtle luminous crest fallback */}
            <svg
              viewBox="0 0 64 64"
              className="absolute inset-0 h-full w-full opacity-25 pointer-events-none"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="24" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="4 3" />
              <polygon points="32,8 52,32 32,56 12,32" fill="none" stroke="white" strokeWidth="1.2" />
            </svg>
            <div className="relative z-10 flex flex-col items-center justify-center text-white drop-shadow">
              <span
                className={`font-extrabold tracking-tight ${
                  size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-lg'
                }`}
              >
                {initials}
              </span>
              {size !== 'sm' && (
                <span className="text-[9px] font-bold uppercase tracking-widest opacity-85 -mt-0.5">
                  {hero.heroClass.slice(0, 4)}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {showTier && (
        <span
          className={`absolute -bottom-1.5 -right-1.5 z-20 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold leading-none shadow-md ${getTierClass(
            activeTier
          )}`}
        >
          {tierLabel}
        </span>
      )}
    </div>
  );
};
