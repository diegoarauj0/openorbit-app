import * as S from "./sideNavigation.component.styled";
import { useLocation } from "react-router";

export function SideNavigationComponent() {
  const { pathname } = useLocation();

  return (
    <S.SideNavigation>
      <S.Logo src="/icons/icon.svg" alt="OpenOrbit" />
      <S.ItemLink
        to={"/conversations"}
        $active={pathname.indexOf("/conversations") === 0}
        aria-label="Conversas"
        title="Conversas"
      >
        <S.NavIcon $src="/icons/chat-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={pathname.indexOf("/conversations") === 0}>Chat</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink to={"/peers"} $active={pathname.indexOf("/peers") === 0} aria-label="Peers" title="Peers">
        <S.NavIcon $src="/icons/peers-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={pathname.indexOf("/peers") === 0}>Peers</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink to={"/replay"} $active={pathname.indexOf("/replay") === 0} aria-label="Replays" title="Replays">
        <S.NavIcon $src="/icons/replay-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={pathname.indexOf("/replay") === 0}>Replay</S.NavLabel>
      </S.ItemLink>

      <S.ItemLink
        to={pathname.indexOf("/settings") === 0 ? pathname : "/settings"}
        $active={pathname.indexOf("/settings") === 0}
        aria-label="Configurações"
        title="Configurações"
      >
        <S.NavIcon $src="/icons/settings-icon.svg" aria-hidden="true" />
        <S.NavLabel $active={pathname.indexOf("/settings") === 0}>Config</S.NavLabel>
      </S.ItemLink>
    </S.SideNavigation>
  );
}
