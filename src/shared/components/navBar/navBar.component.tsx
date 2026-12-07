import { useLocation } from "react-router";
import * as S from "./navBar.component.style";
import { Settings } from "lucide-react";

export function NavBarComponent() {
  const { pathname } = useLocation();

  return (
    <S.NavRail>
      <S.NavGroup aria-label="Navegação principal">
        <S.NavItemLink
          to={pathname.indexOf("/settings") === 0 ? pathname : "/settings"}
          aria-label="Configurações"
          title="Configurações"
        >
          <Settings size={20} />
          <S.NavLabel>Config</S.NavLabel>
        </S.NavItemLink>
      </S.NavGroup>
    </S.NavRail>
  );
}
