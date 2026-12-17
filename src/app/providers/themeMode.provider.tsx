import { themeStorageService } from "@/shared/services/themeStorage.service";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { ThemeModeContext } from "@/shared/contexts/themeMode.context";
import type { ThemeModeType } from "@/shared/types/themeMode.type";
import { darkTheme, lightTheme } from "@/app/token.theme";
import { useState, type PropsWithChildren } from "react";

export function ThemeModeProvider({ children }: PropsWithChildren) {
  const [themeMode, setThemeMode] = useState<ThemeModeType>(() => {
    return themeStorageService.get() ?? "dark";
  });

  function toggleThemeMode() {
    setThemeMode((currentThemeMode) => {
      const nextThemeMode: ThemeModeType = currentThemeMode === "dark" ? "light" : "dark";

      themeStorageService.save(nextThemeMode);

      return nextThemeMode;
    });
  }

  const theme = themeMode === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeModeContext.Provider value={{ themeMode, toggleThemeMode }}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeModeContext.Provider>
  );
}
