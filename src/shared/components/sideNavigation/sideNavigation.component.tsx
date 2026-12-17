import * as S from "./sideNavigation.component.style";
import { useLocation } from "react-router";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";
import { useTranslation } from "react-i18next";

export function SideNavigationComponent() {
  const { pathname } = useLocation();
  const { t } = useTranslation("app");
  const isConversationsActive = pathname.indexOf(ROUTE_CONSTANT.CONVERSATIONS) === 0;
  const isPeersActive = pathname.indexOf(ROUTE_CONSTANT.PEERS) === 0;
  const isReplayActive = pathname.indexOf(ROUTE_CONSTANT.REPLAY) === 0;
  const isSettingsActive = pathname.indexOf(ROUTE_CONSTANT.SETTINGS) === 0;

  return (
    <S.SideNavigation>
      <S.Logo src="/icons/icon.svg" alt="OpenOrbit" />
      <S.ItemLink
        to={ROUTE_CONSTANT.CONVERSATIONS}
        $active={isConversationsActive}
        aria-label={t("NAV.CONVERSATIONS_ARIA_LABEL")}
        title={t("NAV.CONVERSATIONS_TITLE")}
      >
        <S.NavIcon $src="/icons/chat-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isConversationsActive}>{t("NAV.CONVERSATIONS_LABEL")}</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink
        to={ROUTE_CONSTANT.PEERS}
        $active={isPeersActive}
        aria-label={t("NAV.PEERS_ARIA_LABEL")}
        title={t("NAV.PEERS_TITLE")}
      >
        <S.NavIcon $src="/icons/peers-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isPeersActive}>{t("NAV.PEERS_LABEL")}</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink
        to={ROUTE_CONSTANT.REPLAY}
        $active={isReplayActive}
        aria-label={t("NAV.REPLAYS_ARIA_LABEL")}
        title={t("NAV.REPLAYS_TITLE")}
      >
        <S.NavIcon $src="/icons/replay-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isReplayActive}>{t("NAV.REPLAYS_LABEL")}</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink
        to={isSettingsActive ? pathname : ROUTE_CONSTANT.SETTINGS}
        $active={isSettingsActive}
        aria-label={t("NAV.SETTINGS_ARIA_LABEL")}
        title={t("NAV.SETTINGS_TITLE")}
      >
        <S.NavIcon $src="/icons/settings-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isSettingsActive}>{t("NAV.SETTINGS_LABEL")}</S.NavLabel>
      </S.ItemLink>
    </S.SideNavigation>
  );
}
