import * as S from "./sideNavigation.component.styled";
import { useLocation } from "react-router";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

export function SideNavigationComponent() {
  const { pathname } = useLocation();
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
        aria-label="Conversas"
        title="Conversas"
      >
        <S.NavIcon $src="/icons/chat-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isConversationsActive}>Chat</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink to={ROUTE_CONSTANT.PEERS} $active={isPeersActive} aria-label="Peers" title="Peers">
        <S.NavIcon $src="/icons/peers-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isPeersActive}>Peers</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink to={ROUTE_CONSTANT.REPLAY} $active={isReplayActive} aria-label="Replays" title="Replays">
        <S.NavIcon $src="/icons/replay-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isReplayActive}>Replay</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink
        to={isSettingsActive ? pathname : ROUTE_CONSTANT.SETTINGS}
        $active={isSettingsActive}
        aria-label="Configurações"
        title="Configurações"
      >
        <S.NavIcon $src="/icons/settings-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={isSettingsActive}>Config</S.NavLabel>
      </S.ItemLink>
    </S.SideNavigation>
  );
}
