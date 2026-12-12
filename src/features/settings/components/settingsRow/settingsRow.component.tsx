import * as S from "./settingsRow.component.styled";
import type { PropsWithChildren } from "react";

export interface InterfaceSettingsRowProps extends PropsWithChildren {
  $stacked?: boolean;
  description: string;
  title: string;
}

export function SettingsRowComponent({ children, description, title, $stacked }: InterfaceSettingsRowProps) {
  return (
    <S.SettingsRow $stacked={$stacked}>
      <S.SettingsRowText>
        <S.SettingsRowTitle>{title}</S.SettingsRowTitle>
        <S.SettingsRowDescription>{description}</S.SettingsRowDescription>
      </S.SettingsRowText>
      {children}
    </S.SettingsRow>
  );
}
