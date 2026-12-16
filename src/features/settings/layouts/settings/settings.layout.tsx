import { SettingsMenuComponent } from "../../components/settingsMenu/settingsMenu.component";
import * as S from "./settings.layout.styled";
import { useOutlet } from "react-router";

export function SettingsLayout() {
  const outlet = useOutlet();

  return (
    <S.SettingsLayout $outletIsNull={outlet === null}>
      <SettingsMenuComponent $outletIsNull={outlet === null} />
      <S.DetailPane aria-label="Especificação da configuração" $outletIsNull={outlet === null}>
        {outlet}
      </S.DetailPane>
    </S.SettingsLayout>
  );
}
