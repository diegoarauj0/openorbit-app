import { SettingsMenuComponent } from "../../components/settingsMenu/settingsMenu.component";
import * as S from "./settings.layout.style";
import { Outlet } from "react-router";

export function SettingsLayout() {
  return (
    <S.SettingsLayout>
      <SettingsMenuComponent />
      <S.DetailPane aria-label="Especificação da configuração">
        <Outlet />
      </S.DetailPane>
    </S.SettingsLayout>
  );
}
