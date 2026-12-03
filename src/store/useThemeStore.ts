import { create } from "zustand";

import { getDatabase } from "@/db/database";
import {
  darkTheme,
  lightTheme,
  type ThemeMode,
  type ThemeTokens,
} from "@/theme/theme";

interface ThemeState {
  mode: ThemeMode;
  theme: ThemeTokens;
  isLoaded: boolean;
  error: string | null;
  loadTheme: () => Promise<void>;
  setMode: (mode: ThemeMode) => Promise<void>;
  toggleTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: "light",
  theme: lightTheme,
  isLoaded: false,
  error: null,

  loadTheme: async () => {
    try {
      const db = await getDatabase();
      const row = await db.getFirstAsync<{ value: string }>(
        "SELECT value FROM app_settings WHERE key = ?;",
        "theme",
      );
      const mode: ThemeMode =
        row?.value === "dark" ? "dark" : "light";

      set({
        mode,
        theme: mode === "dark" ? darkTheme : lightTheme,
        isLoaded: true,
        error: null,
      });
    } catch {
      set({
        mode: "light",
        theme: lightTheme,
        isLoaded: true,
        error: "Unable to restore the saved theme.",
      });
    }
  },

  setMode: async (mode) => {
    set({
      mode,
      theme: mode === "dark" ? darkTheme : lightTheme,
      isLoaded: true,
      error: null,
    });

    try {
      const db = await getDatabase();
      await db.runAsync(
        `INSERT OR REPLACE INTO app_settings (key, value)
         VALUES (?, ?);`,
        "theme",
        mode,
      );
    } catch {
      set({ error: "Theme changed, but the preference could not be saved." });
    }
  },

  toggleTheme: async () => {
    await get().setMode(get().mode === "dark" ? "light" : "dark");
  },
}));
