"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  applyTheme,
  applyThemeStyles,
  featuredThemes,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  themes,
  type ThemeKey,
} from "@/lib/themes";
import styles from "./ThemePicker.module.css";

export default function ThemePicker() {
  const currentTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    applyThemeStyles(currentTheme);
  }, [currentTheme]);

  const selectTheme = useCallback((themeKey: ThemeKey) => {
    applyTheme(themeKey);
    setOpen(false);
  }, []);

  const surpriseMe = useCallback(() => {
    const keys = (Object.keys(themes) as ThemeKey[]).filter(
      (key) => key !== currentTheme,
    );
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    if (randomKey) {
      selectTheme(randomKey);
    }
  }, [currentTheme, selectTheme]);

  const currentName = useMemo(
    () => themes[currentTheme]?.name ?? "Theme",
    [currentTheme],
  );

  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={styles.toggle}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.label}>Theme</span>
        <span>{currentName}</span>
      </button>

      {open ? (
        <div className={styles.menu} role="menu">
          {featuredThemes.map((key) => {
            const theme = themes[key];
            return (
              <button
                key={key}
                type="button"
                className={`${styles.swatch} ${key === currentTheme ? styles.active : ""}`}
                onClick={() => selectTheme(key)}
                role="menuitem"
              >
                <span
                  className={styles.dot}
                  style={{
                    background: theme.colors["--primary"],
                    boxShadow: `0 0 0 2px ${theme.colors["--bg-primary"]}`,
                  }}
                />
                <span>{theme.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            className={`${styles.swatch} ${styles.random}`}
            onClick={surpriseMe}
            role="menuitem"
          >
            Surprise me
          </button>
        </div>
      ) : null}
    </div>
  );
}
