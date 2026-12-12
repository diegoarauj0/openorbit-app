import type { LucideProps } from "lucide-react/dist/lucide-react.prefixed.js";
import * as S from "./settingsHeader.component.styled";
import type React from "react";

interface InterfaceSettingHeaderProps {
  Icon: React.ComponentType<LucideProps>;
  description: string;
  title: string;
}

export function SettingHeaderComponent(props: InterfaceSettingHeaderProps) {
  const { Icon, description, title } = props;

  return (
    <S.SettingsHeader>
      <S.ContentAvatar aria-hidden="true">
        <Icon size={20} />
      </S.ContentAvatar>
      <S.TitleGroup>
        <S.Title>{title}</S.Title>
        <S.Description>{description}</S.Description>
      </S.TitleGroup>
    </S.SettingsHeader>
  );
}
