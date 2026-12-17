import { ContextProviderError } from "@/shared/errors";
import type { ThemeModeType } from "@/shared/types/themeMode.type";
import { createContext, useContext } from "react";

interface InterfaceThemeModeContext {
  themeMode: ThemeModeType;
  toggleThemeMode: () => void;
}

export const ThemeModeContext = createContext<InterfaceThemeModeContext | null>(null);

export function useThemeModeContext(): InterfaceThemeModeContext {
  const context = useContext(ThemeModeContext);

  if (context === null) {
    throw new ContextProviderError("useThemeModeContext must be used within ThemeModeProvider.");
  }

  return context;
}
