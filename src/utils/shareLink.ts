import type { AppTab, FormationSlotKey, Lang } from '../types';
import { getHeroById } from '../data/heroes';

export const SLOT_KEYS: FormationSlotKey[] = ['backTop', 'backBot', 'midTop', 'midBot', 'front'];

export function buildShareUrl(params: {
  lang: Lang;
  tab: AppTab;
  slots?: Record<FormationSlotKey, string | null>;
  heroId?: string | null;
}): string {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set('lang', params.lang);
  url.searchParams.set('tab', params.tab);

  if (params.heroId) {
    url.searchParams.set('hero', params.heroId);
  }

  if (params.slots) {
    const encoded = SLOT_KEYS.map((k) => params.slots?.[k] ?? '').join(',');
    if (encoded.replace(/,/g, '').length > 0) {
      url.searchParams.set('team', encoded);
    }
  }

  return url.toString();
}

export function parseInitialUrlState(): {
  lang?: Lang;
  tab?: AppTab;
  heroId?: string;
  teamSlots?: Record<FormationSlotKey, string | null>;
} {
  const sp = new URLSearchParams(window.location.search);
  const langParam = sp.get('lang');
  const tabParam = sp.get('tab') as AppTab | null;
  const heroParam = sp.get('hero');
  const teamParam = sp.get('team');

  const validTabs: AppTab[] = ['heroes', 'mechanics', 'meta', 'builder', 'my_heroes', 'artifacts', 'compare', 'calculator'];

  let teamSlots: Record<FormationSlotKey, string | null> | undefined;
  if (teamParam) {
    const parts = teamParam.split(',');
    const next: Record<FormationSlotKey, string | null> = {
      backTop: null,
      backBot: null,
      midTop: null,
      midBot: null,
      front: null,
    };
    SLOT_KEYS.forEach((key, idx) => {
      const id = parts[idx]?.trim();
      if (id && getHeroById(id)) {
        next[key] = id;
      }
    });
    teamSlots = next;
  }

  return {
    lang: langParam === 'vi' || langParam === 'en' ? langParam : undefined,
    tab: tabParam && validTabs.includes(tabParam) ? tabParam : undefined,
    heroId: heroParam && getHeroById(heroParam) ? heroParam : undefined,
    teamSlots,
  };
}
