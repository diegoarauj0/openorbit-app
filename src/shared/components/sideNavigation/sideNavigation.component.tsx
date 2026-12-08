import * as S from "./sideNavigation.component.style";
import { useLocation } from "react-router";
import { Settings } from "lucide-react";

export function NavBarComponent() {
  const { pathname } = useLocation();

  return (
    <S.SideNavigation>
      <S.Logo src="/icons/icon.svg" alt="OpenOrbit" />
      <S.ItemLink
        to={pathname.indexOf("/settings") === 0 ? pathname : "/settings"}
        $active={pathname.indexOf("/settings") === 0}
        aria-label="Configurações"
        title="Configurações"
      >
        <Settings size={20} />
        <S.NavLabel $active={pathname.indexOf("/settings") === 0}>Config</S.NavLabel>
      </S.ItemLink>
    </S.SideNavigation>
  );
}
