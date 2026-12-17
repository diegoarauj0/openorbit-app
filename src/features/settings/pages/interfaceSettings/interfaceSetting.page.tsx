import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { useThemeModeContext } from "@/shared/contexts/themeMode.context";
import { SettingsButton } from "../../styles/settingsButton.style";
import * as P from "../../styles/settingsPanel.style";
import * as S from "../../styles/settingsSpec.style";
import { ArrowLeft, SunMoon } from "lucide-react";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

export function InterfaceSettingPage() {
  const { themeMode, toggleThemeMode } = useThemeModeContext();

  const themeModeLabel = themeMode === "dark" ? "Escuro" : "Claro";

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to={ROUTE_CONSTANT.SETTINGS} aria-label="Voltar para configurações">
          <ArrowLeft size={20} />
        </P.BackToSettingsLink>
        <SettingHeaderComponent Icon={SunMoon} description="Personalize a aparência do app" title="Interface" />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent title="Aparência" />

          <SettingsRowComponent title="Tema" description="Alterne entre o modo claro e escuro da interface.">
            <S.SettingsRowActions>
              <S.SettingsValuePill>{themeModeLabel}</S.SettingsValuePill>
              <SettingsButton type="button" onClick={toggleThemeMode}>
                Alternar tema
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
