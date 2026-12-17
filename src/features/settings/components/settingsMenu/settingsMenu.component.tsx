import { ChevronRight, KeyRound, Search, SunMoon, UserRound } from "lucide-react";
import * as P from "../../styles/settingsPanel.style";
import * as S from "./settingsMenu.component.style";

interface InterfaceSettingsMenuProps {
  $outletIsNull?: boolean;
}

export function SettingsMenuComponent({ $outletIsNull }: InterfaceSettingsMenuProps) {
  return (
    <S.MenuPane aria-label="Menu de configurações" $outletIsNull={$outletIsNull || false}>
      <S.MenuHeader>
        <S.MenuHeaderText>
          <S.MenuTitle>Configurações</S.MenuTitle>
          <S.MenuDescription>Gerencie as preferências do app.</S.MenuDescription>
        </S.MenuHeaderText>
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
        <S.SectionLabel>Geral</S.SectionLabel>
        <S.CategoryNav aria-label="Especificações de configurações">
          <S.CategoryNavLink to={"/settings/interface"}>
            <P.RowAvatar aria-hidden="true">
              <SunMoon size={20} />
            </P.RowAvatar>
            <S.RowBody>
              <S.RowTitle>Interface</S.RowTitle>
              <S.RowSubtitle>Aparência e tema do app</S.RowSubtitle>
            </S.RowBody>
            <S.RowChevron aria-hidden="true">
              <ChevronRight size={15} />
            </S.RowChevron>
          </S.CategoryNavLink>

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

          <S.CategoryNavLink to={"/settings/account"}>
            <P.RowAvatar aria-hidden="true">
              <UserRound size={20} />
            </P.RowAvatar>
            <S.RowBody>
              <S.RowTitle>Conta</S.RowTitle>
              <S.RowSubtitle>Apagar dados locais e sair</S.RowSubtitle>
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
