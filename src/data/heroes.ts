import { HEROES_UR } from './heroesUR';
import { HEROES_SSR } from './heroesSSR';
import type { Hero } from '../types';

export const HEROES: Hero[] = [...HEROES_UR, ...HEROES_SSR];

export const HERO_MAP: Record<string, Hero> = Object.fromEntries(
  HEROES.map((h) => [h.id, h])
);

export function getHeroById(id: string | null | undefined): Hero | undefined {
  if (!id) return undefined;
  return HERO_MAP[id];
}
