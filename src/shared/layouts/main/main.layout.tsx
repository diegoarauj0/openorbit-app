import { SideNavigationComponent } from "@/shared/components/sideNavigation/sideNavigation.component";
import * as S from "./main.layout.styled";
import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <S.MainLayout>
      <SideNavigationComponent />
      <Outlet />
    </S.MainLayout>
  );
}
