import { SideNavigationComponent } from "@/shared/components/sideNavigation/sideNavigation.component";
import * as S from "./main.layout.style";
import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <S.MainLayout>
      <SideNavigationComponent />
      <Outlet />
    </S.MainLayout>
  );
}
