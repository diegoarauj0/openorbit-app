import { ChevronRight, KeyRound, Search, SunMoon, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import * as P from "../../styles/settingsPanel.style";
import * as S from "./settingsMenu.component.style";

interface InterfaceSettingsMenuProps {
  $outletIsNull?: boolean;
}

export function SettingsMenuComponent({ $outletIsNull }: InterfaceSettingsMenuProps) {
  const { t } = useTranslation("settings");

  return (
    <S.MenuPane aria-label={t("MENU.ARIA_LABEL")} $outletIsNull={$outletIsNull || false}>
      <S.MenuHeader>
        <S.MenuHeaderText>
          <S.MenuTitle>{t("MENU.TITLE")}</S.MenuTitle>
          <S.MenuDescription>{t("MENU.DESCRIPTION")}</S.MenuDescription>
        </S.MenuHeaderText>
      </S.MenuHeader>

      <S.SearchWrapper>
        <S.SearchField>
          <S.SearchIconSlot aria-hidden="true">
            <Search size={15} />
          </S.SearchIconSlot>
          <S.SearchInput
            type="text"
            placeholder={t("MENU.SEARCH_PLACEHOLDER")}
            aria-label={t("MENU.SEARCH_ARIA_LABEL")}
          />
        </S.SearchField>
      </S.SearchWrapper>

      <S.ScrollArea>
        <S.SectionLabel>{t("MENU.SECTION_GENERAL")}</S.SectionLabel>
        <S.CategoryNav aria-label={t("MENU.CATEGORIES_ARIA_LABEL")}>
          <S.CategoryNavLink to={"/settings/interface"}>
            <P.RowAvatar aria-hidden="true">
              <SunMoon size={20} />
            </P.RowAvatar>
            <S.RowBody>
              <S.RowTitle>{t("CATEGORY.INTERFACE.TITLE")}</S.RowTitle>
              <S.RowSubtitle>{t("CATEGORY.INTERFACE.DESCRIPTION")}</S.RowSubtitle>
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
              <S.RowTitle>{t("CATEGORY.KEYS.TITLE")}</S.RowTitle>
              <S.RowSubtitle>{t("CATEGORY.KEYS.DESCRIPTION")}</S.RowSubtitle>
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
              <S.RowTitle>{t("CATEGORY.ACCOUNT.TITLE")}</S.RowTitle>
              <S.RowSubtitle>{t("CATEGORY.ACCOUNT.DESCRIPTION")}</S.RowSubtitle>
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
