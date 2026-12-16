import * as S from "./settingsRow.component.styled";
import type { PropsWithChildren } from "react";

export interface InterfaceSettingsRowProps extends PropsWithChildren {
  description: string;
  $stacked?: boolean;
  title: string;
}

export function SettingsRowComponent(props: InterfaceSettingsRowProps) {
  const { children, description, title, $stacked } = props;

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
