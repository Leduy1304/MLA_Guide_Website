import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { AppTab, FormationSlotKey, Lang, SavedTeam, ThemeMode } from '../types';
import { getHeroById } from '../data/heroes';
import { parseInitialUrlState, SLOT_KEYS } from '../utils/shareLink';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  myHeroes: string[];
  toggleMyHero: (heroId: string) => void;
  importMyHeroes: (ids: string[]) => void;
  clearMyHeroes: () => void;
  builderSlots: Record<FormationSlotKey, string | null>;
  setBuilderSlot: (slot: FormationSlotKey, heroId: string | null) => void;
  addHeroToFirstFreeSlot: (heroId: string) => void;
  loadTeamToBuilder: (slots: Record<FormationSlotKey, string | null>) => void;
  clearBuilder: () => void;
  savedTeams: SavedTeam[];
  saveCurrentTeam: (name: string) => void;
  deleteSavedTeam: (id: string) => void;
  selectedHeroId: string | null;
  openHeroModal: (heroId: string) => void;
  closeHeroModal: () => void;
  glossaryOpen: boolean;
  glossaryQuery: string;
  openGlossary: (query?: string) => void;
  closeGlossary: () => void;
  compareIds: [string | null, string | null];
  setCompareHero: (index: 0 | 1, heroId: string | null) => void;
  addHeroToCompare: (heroId: string) => void;
  swapCompareHeroes: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LS_LANG = 'mla_codex_lang';
const LS_THEME = 'mla_codex_theme';
const LS_MY_HEROES = 'mla_codex_my_heroes';
const LS_SAVED_TEAMS = 'mla_codex_saved_teams';
const LS_BUILDER = 'mla_codex_builder_slots';
const LS_COMPARE = 'mla_codex_compare_ids';

const EMPTY_SLOTS: Record<FormationSlotKey, string | null> = {
  backTop: null,
  backBot: null,
  midTop: null,
  midBot: null,
  front: null,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialUrl = parseInitialUrlState();

  const [lang, setLangState] = useState<Lang>(() => {
    if (initialUrl.lang) return initialUrl.lang;
    const saved = localStorage.getItem(LS_LANG);
    return saved === 'en' ? 'en' : 'vi';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(LS_THEME);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeTab, setActiveTab] = useState<AppTab>(() => {
    if (initialUrl.tab) return initialUrl.tab;
    if (initialUrl.teamSlots) return 'builder';
    return 'heroes';
  });

  const [myHeroes, setMyHeroes] = useState<string[]>(() =>
    readStorage<string[]>(LS_MY_HEROES, []).filter((id) => Boolean(getHeroById(id)))
  );

  const [savedTeams, setSavedTeams] = useState<SavedTeam[]>(() =>
    readStorage<SavedTeam[]>(LS_SAVED_TEAMS, [])
  );

  const [builderSlots, setBuilderSlots] = useState<Record<FormationSlotKey, string | null>>(() => {
    if (initialUrl.teamSlots) return initialUrl.teamSlots;
    return readStorage<Record<FormationSlotKey, string | null>>(LS_BUILDER, EMPTY_SLOTS);
  });

  const [compareIds, setCompareIds] = useState<[string | null, string | null]>(() =>
    readStorage<[string | null, string | null]>(LS_COMPARE, ['aeon-rista', 'wistful-feng'])
  );

  const [selectedHeroId, setSelectedHeroId] = useState<string | null>(() => initialUrl.heroId ?? null);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    localStorage.setItem(LS_LANG, lang);
    document.documentElement.setAttribute('lang', lang);
    document.title =
      lang === 'vi'
        ? 'MLA Codex VN — Cẩm nang Tướng, Kỹ năng & Đội hình Meta'
        : 'MLA Codex VN — Complete Heroes, Skills & Meta Formations Guide';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(LS_THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0e1526' : '#f2f5fa');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(LS_MY_HEROES, JSON.stringify(myHeroes));
  }, [myHeroes]);

  useEffect(() => {
    localStorage.setItem(LS_SAVED_TEAMS, JSON.stringify(savedTeams));
  }, [savedTeams]);

  useEffect(() => {
    localStorage.setItem(LS_BUILDER, JSON.stringify(builderSlots));
  }, [builderSlots]);

  useEffect(() => {
    localStorage.setItem(LS_COMPARE, JSON.stringify(compareIds));
  }, [compareIds]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleMyHero = (heroId: string) => {
    setMyHeroes((prev) =>
      prev.includes(heroId) ? prev.filter((id) => id !== heroId) : [...prev, heroId]
    );
  };

  const importMyHeroes = (ids: string[]) => {
    const valid = Array.from(new Set(ids.filter((id) => Boolean(getHeroById(id)))));
    setMyHeroes(valid);
  };

  const clearMyHeroes = () => setMyHeroes([]);

  const setBuilderSlot = (slot: FormationSlotKey, heroId: string | null) => {
    setBuilderSlots((prev) => {
      const next = { ...prev };
      if (heroId) {
        // Prevent duplicate hero across slots by clearing existing occurrence
        SLOT_KEYS.forEach((k) => {
          if (next[k] === heroId) next[k] = null;
        });
      }
      next[slot] = heroId;
      return next;
    });
  };

  const addHeroToFirstFreeSlot = (heroId: string) => {
    const hero = getHeroById(heroId);
    if (!hero) return;
    const isAlreadyIn = SLOT_KEYS.some((k) => builderSlots[k] === heroId);
    if (isAlreadyIn) {
      showToast(
        lang === 'vi' ? `${hero.name} đã có trong đội hình!` : `${hero.name} is already in Team Builder!`
      );
      return;
    }
    const preferredOrder: FormationSlotKey[] =
      hero.heroClass === 'Tank'
        ? ['front', 'midTop', 'midBot', 'backTop', 'backBot']
        : hero.heroClass === 'Fighter'
          ? ['midTop', 'front', 'midBot', 'backTop', 'backBot']
          : ['backTop', 'backBot', 'midTop', 'midBot', 'front'];
    const freeKey = preferredOrder.find((k) => !builderSlots[k]);
    if (!freeKey) {
      showToast(
        lang === 'vi'
          ? 'Đội hình 5 vị trí đã đầy! Hãy bỏ bớt tướng trong Xếp Đội hình.'
          : 'All 5 slots are full! Remove a hero in Team Builder first.'
      );
      return;
    }
    setBuilderSlot(freeKey, heroId);
    showToast(
      lang === 'vi'
        ? `Đã thêm ${hero.name} vào Xếp Đội hình`
        : `Added ${hero.name} to Team Builder`
    );
  };

  const loadTeamToBuilder = (slots: Record<FormationSlotKey, string | null>) => {
    setBuilderSlots({ ...slots });
    setActiveTab('builder');
    showToast(
      lang === 'vi' ? 'Đã nạp đội hình vào Xếp Đội hình!' : 'Loaded team into Team Builder!'
    );
  };

  const clearBuilder = () => setBuilderSlots({ ...EMPTY_SLOTS });

  const saveCurrentTeam = (name: string) => {
    const count = SLOT_KEYS.filter((k) => Boolean(builderSlots[k])).length;
    if (count === 0) {
      showToast(
        lang === 'vi' ? 'Hãy chọn ít nhất 1 tướng trước khi lưu!' : 'Add at least 1 hero before saving!'
      );
      return;
    }
    const cleanName =
      name.trim() || (lang === 'vi' ? `Đội hình #${savedTeams.length + 1}` : `Saved Team #${savedTeams.length + 1}`);
    const newTeam: SavedTeam = {
      id: `${Date.now()}`,
      name: cleanName,
      slots: { ...builderSlots },
      createdAt: new Date().toISOString(),
    };
    setSavedTeams((prev) => [newTeam, ...prev].slice(0, 50));
    showToast(lang === 'vi' ? `Đã lưu "${cleanName}"!` : `Saved "${cleanName}"!`);
  };

  const deleteSavedTeam = (id: string) => {
    setSavedTeams((prev) => prev.filter((t) => t.id !== id));
  };

  const openHeroModal = (heroId: string) => setSelectedHeroId(heroId);
  const closeHeroModal = () => setSelectedHeroId(null);

  const openGlossary = (query = '') => {
    setGlossaryQuery(query);
    setGlossaryOpen(true);
  };
  const closeGlossary = () => setGlossaryOpen(false);

  const setCompareHero = (index: 0 | 1, heroId: string | null) => {
    setCompareIds((prev) => {
      const next: [string | null, string | null] = [...prev] as [string | null, string | null];
      next[index] = heroId;
      return next;
    });
  };

  const addHeroToCompare = (heroId: string) => {
    const hero = getHeroById(heroId);
    if (!hero) return;
    setCompareIds((prev) => {
      if (prev[0] === heroId || prev[1] === heroId) return prev;
      if (!prev[0]) return [heroId, prev[1]];
      if (!prev[1]) return [prev[0], heroId];
      return [prev[0], heroId];
    });
    setActiveTab('compare');
    setSelectedHeroId(null);
    showToast(
      lang === 'vi' ? `Đã đưa ${hero.name} vào So sánh tướng` : `Added ${hero.name} to Hero Compare`
    );
  };

  const swapCompareHeroes = () => {
    setCompareIds((prev) => [prev[1], prev[0]]);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        myHeroes,
        toggleMyHero,
        importMyHeroes,
        clearMyHeroes,
        builderSlots,
        setBuilderSlot,
        addHeroToFirstFreeSlot,
        loadTeamToBuilder,
        clearBuilder,
        savedTeams,
        saveCurrentTeam,
        deleteSavedTeam,
        selectedHeroId,
        openHeroModal,
        closeHeroModal,
        glossaryOpen,
        glossaryQuery,
        openGlossary,
        closeGlossary,
        compareIds,
        setCompareHero,
        addHeroToCompare,
        swapCompareHeroes,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
