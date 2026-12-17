import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { useThemeModeContext } from "@/shared/contexts/themeMode.context";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";
import * as P from "../../styles/settingsPanel.style";
import * as S from "../../styles/settingsSpec.style";
import { ArrowLeft, Moon, Sun, SunMoon } from "lucide-react";
import { useTranslation } from "react-i18next";

const LANGUAGE_OPTIONS = [
  { code: "pt-BR", flag: "/flags/br.png", labelKey: "INTERFACE.LANGUAGE_PT_BR" },
  { code: "en-US", flag: "/flags/us.png", labelKey: "INTERFACE.LANGUAGE_EN_US" },
  { code: "es-ES", flag: "/flags/es.png", labelKey: "INTERFACE.LANGUAGE_ES_ES" },
] as const;

export function InterfaceSettingPage() {
  const { themeMode, toggleThemeMode } = useThemeModeContext();
  const { t, i18n } = useTranslation("settings");

  function handleChangeLanguage(languageCode: string) {
    void i18n.changeLanguage(languageCode);
  }

  function handleSelectThemeMode(nextMode: "light" | "dark") {
    if (themeMode !== nextMode) toggleThemeMode();
  }

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to={ROUTE_CONSTANT.SETTINGS} aria-label={t("LAYOUT.BACK_TO_SETTINGS_ARIA_LABEL")}>
          <ArrowLeft size={20} />
        </P.BackToSettingsLink>
        <SettingHeaderComponent
          Icon={SunMoon}
          description={t("INTERFACE.HEADER_DESCRIPTION")}
          title={t("INTERFACE.HEADER_TITLE")}
        />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent title={t("INTERFACE.APPEARANCE_SECTION_TITLE")} />

          <SettingsRowComponent title={t("INTERFACE.THEME_ROW_TITLE")} description={t("INTERFACE.THEME_ROW_DESCRIPTION")}>
            <S.SettingsThemeList>
              <S.SettingsThemeOption
                type="button"
                $isSelected={themeMode === "light"}
                aria-pressed={themeMode === "light"}
                onClick={() => handleSelectThemeMode("light")}
              >
                <Sun size={16} aria-hidden="true" />
                <S.SettingsThemeOptionLabel>{t("INTERFACE.THEME_MODE_LIGHT")}</S.SettingsThemeOptionLabel>
              </S.SettingsThemeOption>

              <S.SettingsThemeOption
                type="button"
                $isSelected={themeMode === "dark"}
                aria-pressed={themeMode === "dark"}
                onClick={() => handleSelectThemeMode("dark")}
              >
                <Moon size={16} aria-hidden="true" />
                <S.SettingsThemeOptionLabel>{t("INTERFACE.THEME_MODE_DARK")}</S.SettingsThemeOptionLabel>
              </S.SettingsThemeOption>
            </S.SettingsThemeList>
          </SettingsRowComponent>
        </S.SettingsSection>

        <S.SettingsSection>
          <SettingsSectionHeaderComponent title={t("INTERFACE.LANGUAGE_SECTION_TITLE")} />

          <SettingsRowComponent
            $stacked
            title={t("INTERFACE.LANGUAGE_ROW_TITLE")}
            description={t("INTERFACE.LANGUAGE_ROW_DESCRIPTION")}
          >
            <S.SettingsLanguageList>
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = i18n.resolvedLanguage === option.code || i18n.language === option.code;

                return (
                  <S.SettingsLanguageOption
                    key={option.code}
                    type="button"
                    $isSelected={isSelected}
                    aria-pressed={isSelected}
                    onClick={() => handleChangeLanguage(option.code)}
                  >
                    <S.SettingsLanguageFlag src={option.flag} alt="" aria-hidden="true" />
                    <S.SettingsLanguageName>{t(option.labelKey)}</S.SettingsLanguageName>
                  </S.SettingsLanguageOption>
                );
              })}
            </S.SettingsLanguageList>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
