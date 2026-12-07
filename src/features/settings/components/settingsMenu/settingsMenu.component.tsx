import { ChevronRight, KeyRound, Search } from "lucide-react";
import * as P from "../../styles/settingsPanel.style";
import * as S from "./settingsMenu.component.style";

export function SettingsMenuComponent() {
  return (
    <S.MenuPane aria-label="Menu de configurações">
      <S.MenuHeader>
        <S.MenuTitle>Configurações</S.MenuTitle>
      </S.MenuHeader>

      <S.SearchWrapper>
        <S.SearchField>
          <S.SearchIconSlot aria-hidden="true">
            <Search size={15} />
          </S.SearchIconSlot>
          <S.SearchInput type="text" placeholder="Pesquisar configurações..." aria-label="Pesquisar configurações" />
        </S.SearchField>
      </S.SearchWrapper>

      <S.ScrollArea>
        <S.CategoryNav aria-label="Especificações de configurações">
          <S.CategoryNavLink to={"/settings/keys"}>
            <P.RowAvatar aria-hidden="true">
              <KeyRound size={20} />
            </P.RowAvatar>
            <S.RowBody>
              <S.RowTitle>Keys</S.RowTitle>
              <S.RowSubtitle>Configurações de par de chaves</S.RowSubtitle>
            </S.RowBody>
            <S.RowChevron aria-hidden="true">
              <ChevronRight size={15} />
            </S.RowChevron>
          </S.CategoryNavLink>
        </S.CategoryNav>
      </S.ScrollArea>
    </S.MenuPane>
  );
}
