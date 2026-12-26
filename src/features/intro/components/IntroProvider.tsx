"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

interface IntroContextValue {
  introActive: boolean;
  heroReady: boolean;
  dismissIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introActive: false,
  heroReady: true,
  dismissIntro: () => {},
});

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Resets on full browser refresh/reload; stays true across client-side SPA route transitions
let hasPlayedThisLoad = false;

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introActive, setIntroActive] = useState(false);
  const [heroReady, setHeroReady] = useState(true);

  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || hasPlayedThisLoad) return;
    setIntroActive(true);
    setHeroReady(false);
  }, []);

  const dismissIntro = useCallback(() => {
    hasPlayedThisLoad = true;
    setIntroActive(false);
    setHeroReady(true);
  }, []);

  return (
    <IntroContext.Provider value={{ introActive, heroReady, dismissIntro }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntroReady(): boolean {
  return useContext(IntroContext).heroReady;
}

export function useIntroState(): IntroContextValue {
  return useContext(IntroContext);
}
