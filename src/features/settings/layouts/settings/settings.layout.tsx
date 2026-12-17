import { SettingsMenuComponent } from "../../components/settingsMenu/settingsMenu.component";
import { useTranslation } from "react-i18next";
import * as S from "./settings.layout.style";
import { useOutlet } from "react-router";

export function SettingsLayout() {
  const outlet = useOutlet();
  const { t } = useTranslation("settings");

  return (
    <S.SettingsLayout $outletIsNull={outlet === null}>
      <SettingsMenuComponent $outletIsNull={outlet === null} />
      <S.DetailPane aria-label={t("LAYOUT.DETAIL_PANE_ARIA_LABEL")} $outletIsNull={outlet === null}>
        {outlet}
      </S.DetailPane>
    </S.SettingsLayout>
  );
}
