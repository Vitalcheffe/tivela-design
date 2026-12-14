"use client";

import * as React from "react";

export const TIVELA_THEMES = ["vitrine", "mre", "invest", "pro", "auth", "studio"] as const;
export type TivelaTheme = (typeof TIVELA_THEMES)[number];
export type TextDirection = "ltr" | "rtl";

export function isTivelaTheme(value: string): value is TivelaTheme {
  return (TIVELA_THEMES as readonly string[]).includes(value);
}

type ThemeContextValue = {
  theme: TivelaTheme;
  setTheme: (theme: TivelaTheme) => void;
  direction: TextDirection;
  setDirection: (direction: TextDirection) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  theme?: TivelaTheme;
  direction?: TextDirection;
  /** Persist the chosen theme in localStorage (useful for demos, not for SSR products). */
  persist?: boolean;
  storageKey?: string;
  children: React.ReactNode;
};

/**
 * Applies the product theme to <html data-theme="...">.
 * For SSR, also render <html data-theme="mre" dir="ltr"> server-side to avoid a flash.
 */
export function ThemeProvider({
  theme = "vitrine",
  direction = "ltr",
  persist = false,
  storageKey = "tivela-theme",
  children,
}: ThemeProviderProps) {
  const [current, setCurrent] = React.useState<TivelaTheme>(theme);
  const [dir, setDir] = React.useState<TextDirection>(direction);

  React.useEffect(() => {
    if (!persist) return;
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored && isTivelaTheme(stored)) setCurrent(stored);
    } catch {
      /* storage unavailable — ignore */
    }
  }, [persist, storageKey]);

  React.useEffect(() => {
    document.documentElement.dataset.theme = current;
  }, [current]);

  React.useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  const setTheme = React.useCallback(
    (next: TivelaTheme) => {
      setCurrent(next);
      if (persist) {
        try {
          window.localStorage.setItem(storageKey, next);
        } catch {
          /* ignore */
        }
      }
    },
    [persist, storageKey]
  );

  const setDirection = React.useCallback((next: TextDirection) => {
    setDir(next);
  }, []);

  const value = React.useMemo(
    () => ({ theme: current, setTheme, direction: dir, setDirection }),
    [current, setTheme, dir, setDirection]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider.");
  }
  return context;
}
