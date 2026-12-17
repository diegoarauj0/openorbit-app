import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";
import type { ThemeModeType } from "@/shared/types/themeMode.type";

class ThemeStorageService {
  public get(): ThemeModeType | null {
    const themeMode = localStorage.getItem(STORAGE_KEY_CONSTANT.THEME_MODE);

    if (themeMode === "dark" || themeMode === "light") {
      return themeMode;
    }

    return null;
  }

  public save(themeMode: ThemeModeType): void {
    localStorage.setItem(STORAGE_KEY_CONSTANT.THEME_MODE, themeMode);
  }
}

export const themeStorageService = new ThemeStorageService();
