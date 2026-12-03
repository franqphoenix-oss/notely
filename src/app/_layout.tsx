import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { useThemeStore } from "@/store/useThemeStore";

export default function RootLayout() {
  const theme = useThemeStore((state) => state.theme);
  const loadTheme = useThemeStore((state) => state.loadTheme);

  useEffect(() => {
    void loadTheme();
  }, [loadTheme]);

  return (
    <>
      <StatusBar style={theme.statusBar} />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      />
    </>
  );
}
