import { getHeroById, HEROES } from '../data/heroes';
import type { Faction, Hero, LocalizedText, MechanicId } from '../types';

export interface ActiveResonanceBadge {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  active: boolean;
  tone: 'gold' | 'chaos' | 'astral' | 'order' | 'muted';
}

export interface TeamAnalysis {
  heroes: Hero[];
  resonances: ActiveResonanceBadge[];
  roles: {
    key: string;
    label: LocalizedText;
    ok: boolean;
  }[];
  synergies: {
    title: string;
    note: LocalizedText;
  }[];
  mechanicsCovered: MechanicId[];
}

const BASIC_FACTIONS: Faction[] = ['Elemental', 'Tech', 'Martial', 'Light', 'Dark'];

export function evaluateResonances(heroIds: (string | null)[]): ActiveResonanceBadge[] {
  const heroes = heroIds.map((id) => getHeroById(id)).filter((h): h is Hero => Boolean(h));
  if (heroes.length === 0) return [];

  const orderCount = heroes.filter((h) => h.factions.includes('Order')).length;
  const chaosCount = heroes.filter((h) => h.factions.includes('Chaos')).length;
  const astralCount = heroes.filter((h) => h.factions.includes('Astral')).length;

  // Evaluate best Basic Attribute Resonance (Order counts as wildcard for any basic faction)
  let bestBasicSummary: { vi: string; en: string } | null = null;
  let bestBasicActive = false;

  // Also check 5-same Order directly
  if (orderCount >= 3) {
    bestBasicActive = true;
    bestBasicSummary =
      orderCount >= 5
        ? { vi: '5 Order (+25% HP / +25% ATK)', en: '5 Order (+25% HP / +25% ATK)' }
        : orderCount === 4
          ? { vi: '4 Order (+20% HP / +20% ATK)', en: '4 Order (+20% HP / +20% ATK)' }
          : { vi: '3 Order (+10% HP / +15% ATK)', en: '3 Order (+10% HP / +15% ATK)' };
  }

  for (const faction of BASIC_FACTIONS) {
    const matchCount = heroes.filter((h) => h.factions.includes(faction)).length;
    const totalWithWildcard = Math.min(5, matchCount + orderCount);
    if (totalWithWildcard >= 3) {
      const remaining = heroes.filter((h) => !h.factions.includes(faction) && !h.factions.includes('Order'));
      const pairCount = BASIC_FACTIONS.some(
        (other) => other !== faction && remaining.filter((h) => h.factions.includes(other)).length >= 2
      );
      if (totalWithWildcard >= 5) {
        bestBasicActive = true;
        bestBasicSummary = { vi: `5 ${faction} (+25% HP / +25% ATK)`, en: `5 ${faction} (+25% HP / +25% ATK)` };
        break;
      } else if (totalWithWildcard === 4 && !bestBasicSummary?.en.startsWith('5')) {
        bestBasicActive = true;
        bestBasicSummary = { vi: `4 ${faction} (+20% HP / +20% ATK)`, en: `4 ${faction} (+20% HP / +20% ATK)` };
      } else if (totalWithWildcard === 3 && pairCount && !bestBasicSummary?.en.startsWith('4') && !bestBasicSummary?.en.startsWith('5')) {
        bestBasicActive = true;
        bestBasicSummary = { vi: `3 ${faction} + 2 Hệ khác (+15% HP / +18% ATK)`, en: `3 ${faction} + 2 Pair (+15% HP / +18% ATK)` };
      } else if (!bestBasicSummary) {
        bestBasicActive = true;
        bestBasicSummary = { vi: `3 ${faction} (+10% HP / +15% ATK)`, en: `3 ${faction} (+10% HP / +15% ATK)` };
      }
    }
  }

  const badges: ActiveResonanceBadge[] = [
    {
      id: 'basic',
      label: { vi: 'Cộng hưởng Hệ', en: 'Basic Resonance' },
      detail: bestBasicSummary ?? { vi: 'Chưa đủ 3 cùng hệ', en: 'Need 3+ matching' },
      active: bestBasicActive,
      tone: bestBasicActive ? 'gold' : 'muted',
    },
    {
      id: 'chaos',
      label: { vi: `Chaos (${chaosCount}/5)`, en: `Chaos (${chaosCount}/5)` },
      detail:
        chaosCount === 0
          ? { vi: '0 Chaos', en: 'Inactive' }
          : chaosCount === 1
            ? { vi: '+30% DEF đội', en: '+30% team DEF' }
            : chaosCount === 2
              ? { vi: '+30% DEF • +25% Nộ nhận đòn', en: '+30% DEF • +25% Dmg Energy' }
              : chaosCount === 3
                ? { vi: '+DEF • +Nộ • +15% Crit Rate', en: '+DEF • +Energy • +15% Crit' }
                : chaosCount === 4
                  ? { vi: '+DEF • +Nộ • +15% Crit • +30% Crit DMG', en: '4/5 Chaos (+30% Crit DMG)' }
                  : { vi: 'Tối đa 5/5 Chaos (+25 Agility)', en: 'Max 5/5 Chaos (+25 Agility)' },
      active: chaosCount > 0,
      tone: chaosCount > 0 ? 'chaos' : 'muted',
    },
    {
      id: 'astral',
      label: { vi: `Astral (${astralCount}/5)`, en: `Astral (${astralCount}/5)` },
      detail:
        astralCount === 0
          ? { vi: '0 Astral', en: 'Inactive' }
          : astralCount === 1
            ? { vi: 'Time Pause 3s mỗi 15s', en: '3s Time Pause / 15s' }
            : astralCount === 2
              ? { vi: 'Time Pause +30% ATK & Crit', en: '+30% ATK & Crit in Pause' }
              : astralCount === 3
                ? { vi: '+Hồi 20% máu mất', en: '+20% Lost HP Heal' }
                : astralCount === 4
                  ? { vi: '+30% Heal & +400 Agility', en: '+30% Heal & +400 Agility' }
                  : { vi: 'Tối đa 5/5 (+100 / -100 Nộ)', en: 'Max 5/5 (+100 / -100 Energy)' },
      active: astralCount > 0,
      tone: astralCount > 0 ? 'astral' : 'muted',
    },
  ];

  const hasAeonRista = heroes.some((h) => h.id === 'aeon-rista');
  badges.push({
    id: 'primal-chaos',
    label: { vi: 'Primal Chaos', en: 'Primal Chaos' },
    detail: hasAeonRista
      ? { vi: `Kích hoạt! +300 Nộ cho ${chaosCount} tướng Chaos`, en: `Active! +300 Energy to ${chaosCount} Chaos` }
      : { vi: 'Cần Aeon Rista (A0+)', en: 'Requires Aeon Rista (A0+)' },
    active: hasAeonRista,
    tone: hasAeonRista ? 'chaos' : 'muted',
  });

  const hasWistfulFeng = heroes.some((h) => h.id === 'wistful-feng');
  badges.push({
    id: 'primal-order',
    label: { vi: 'Primal Order', en: 'Primal Order' },
    detail: hasWistfulFeng
      ? { vi: `Kích hoạt! Karmic Domain (${orderCount} Order)`, en: `Active! Karmic Domain (${orderCount} Order)` }
      : { vi: 'Cần Wistful Feng (A0+)', en: 'Requires Wistful Feng (A0+)' },
    active: hasWistfulFeng,
    tone: hasWistfulFeng ? 'order' : 'muted',
  });

  return badges;
}

export function analyzeTeam(heroIds: (string | null)[]): TeamAnalysis {
  const heroes = heroIds.map((id) => getHeroById(id)).filter((h): h is Hero => Boolean(h));
  const resonances = evaluateResonances(heroIds);

  const roles = [
    {
      key: 'tank',
      label: { vi: 'Tuyến đầu / Đỡ đòn (Tank)', en: 'Frontline / Tank' },
      ok: heroes.some((h) => h.roleFlags.tank || h.heroClass === 'Tank'),
    },
    {
      key: 'carry',
      label: { vi: 'Chủ lực sát thương (Carry)', en: 'Main Damage (Carry)' },
      ok: heroes.some((h) => h.roleFlags.carry),
    },
    {
      key: 'sustain',
      label: { vi: 'Hồi máu hoặc Tạo khiên', en: 'Heal or Shield' },
      ok: heroes.some((h) => h.roleFlags.sustain || h.mechanics.includes('heal') || h.mechanics.includes('shield')),
    },
    {
      key: 'battery',
      label: { vi: 'Sạc Năng lượng (Battery)', en: 'Energy Battery' },
      ok: heroes.some((h) => h.roleFlags.battery || h.mechanics.includes('energy_battery')),
    },
    {
      key: 'cc',
      label: { vi: 'Khống chế (Crowd Control)', en: 'Crowd Control (CC)' },
      ok: heroes.some((h) => h.roleFlags.cc),
    },
    {
      key: 'lifesaver',
      label: { vi: 'Cứu tử (Bất tử / Hồi sinh)', en: 'Lifesaver (Immortal / Revive)' },
      ok: heroes.some((h) => h.roleFlags.lifesaver || h.mechanics.includes('death_immunity') || h.mechanics.includes('revive')),
    },
  ];

  // Detect partner synergies
  const synergies: { title: string; note: LocalizedText }[] = [];
  const seenPairs = new Set<string>();
  const idSet = new Set(heroes.map((h) => h.id));

  for (const h of heroes) {
    for (const p of h.partners) {
      if (idSet.has(p.heroId)) {
        const pairKey = [h.id, p.heroId].sort().join('+');
        if (!seenPairs.has(pairKey)) {
          seenPairs.add(pairKey);
          const partnerHero = getHeroById(p.heroId);
          if (partnerHero) {
            synergies.push({
              title: `${h.name} + ${partnerHero.name}`,
              note: p.note,
            });
          }
        }
      }
    }
  }

  const mechanicsSet = new Set<MechanicId>();
  heroes.forEach((h) => h.mechanics.forEach((m) => mechanicsSet.add(m)));

  return {
    heroes,
    resonances,
    roles,
    synergies,
    mechanicsCovered: Array.from(mechanicsSet),
  };
}

const TIER_SCORE: Record<string, number> = {
  'S+': 24,
  S: 18,
  A: 12,
  B: 7,
  C: 3,
  D: 1,
  '?': 10,
  Fodder: -50,
};

export interface SmartSuggestion {
  hero: Hero;
  score: number;
  reasons: LocalizedText[];
}

export function getSmartSuggestions(
  heroIds: (string | null)[],
  myHeroes: string[],
  myHeroesOnly: boolean
): SmartSuggestion[] {
  const placed = heroIds.map((id) => getHeroById(id)).filter((h): h is Hero => Boolean(h));
  const placedIds = new Set(placed.map((h) => h.id));
  const mySet = new Set(myHeroes);
  const analysis = analyzeTeam(heroIds);
  const missingRoles = new Set(analysis.roles.filter((r) => !r.ok).map((r) => r.key));

  const chaosCount = placed.filter((h) => h.factions.includes('Chaos')).length;
  const astralCount = placed.filter((h) => h.factions.includes('Astral')).length;
  const orderCount = placed.filter((h) => h.factions.includes('Order')).length;

  const candidates = HEROES.filter((h) => {
    if (placedIds.has(h.id) || h.pveTier === 'Fodder') return false;
    if (myHeroesOnly && !mySet.has(h.id)) return false;
    return true;
  });

  const scored: SmartSuggestion[] = candidates.map((hero) => {
    let score = TIER_SCORE[hero.pveTier] ?? 0;
    const reasons: LocalizedText[] = [];

    // Direct partner synergy
    for (const p of placed) {
      const match = p.partners.find((x) => x.heroId === hero.id) || hero.partners.find((x) => x.heroId === p.id);
      if (match) {
        score += 36;
        reasons.push({
          vi: `Ăn ý với ${p.name}`,
          en: `Synergy with ${p.name}`,
        });
      }
    }

    // Missing tactical roles
    if (missingRoles.has('tank') && (hero.roleFlags.tank || hero.heroClass === 'Tank')) {
      score += 22;
      reasons.push({ vi: 'Bổ sung Tanker tuyến đầu', en: 'Fills Frontline / Tank' });
    }
    if (missingRoles.has('carry') && hero.roleFlags.carry) {
      score += 22;
      reasons.push({ vi: 'Bổ sung Chủ lực sát thương', en: 'Fills Main Carry' });
    }
    if (missingRoles.has('sustain') && hero.roleFlags.sustain) {
      score += 18;
      reasons.push({ vi: 'Bổ sung Hồi máu / Khiên', en: 'Fills Heal / Shield' });
    }
    if (missingRoles.has('battery') && hero.roleFlags.battery) {
      score += 18;
      reasons.push({ vi: 'Bổ sung Sạc Năng lượng', en: 'Fills Energy Battery' });
    }
    if (missingRoles.has('lifesaver') && hero.roleFlags.lifesaver) {
      score += 18;
      reasons.push({ vi: 'Bổ sung Cứu tử / Hồi sinh', en: 'Fills Lifesaver / Revive' });
    }

    // Resonance boosts
    if (chaosCount >= 1 && hero.factions.includes('Chaos')) {
      score += 16;
      reasons.push({ vi: `Tăng mốc Chaos (${chaosCount + 1}/5)`, en: `Advances Chaos (${chaosCount + 1}/5)` });
    }
    if (astralCount >= 1 && hero.factions.includes('Astral')) {
      score += 16;
      reasons.push({ vi: `Tăng mốc Astral (${astralCount + 1}/5)`, en: `Advances Astral (${astralCount + 1}/5)` });
    }
    if (orderCount >= 1 && hero.factions.includes('Order')) {
      score += 12;
      reasons.push({ vi: 'Cộng hưởng hệ Order', en: 'Order Resonance synergy' });
    }

    if (reasons.length === 0) {
      reasons.push({
        vi: `Tướng ${hero.pveTier} đa dụng`,
        en: `Strong ${hero.pveTier} flex pick`,
      });
    }

    return { hero, score, reasons: reasons.slice(0, 2) };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 12);
}
