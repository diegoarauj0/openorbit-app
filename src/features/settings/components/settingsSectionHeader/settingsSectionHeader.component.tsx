import * as S from "./settingsSectionHeader.component.styled";

interface InterfaceSettingsSectionHeaderProps {
  title: string;
  badge?: string;
}

export function SettingsSectionHeaderComponent(props: InterfaceSettingsSectionHeaderProps) {
  const { badge, title } = props;

  return (
    <S.SettingsSectionHeader>
      <S.SettingsSectionTitle>{title}</S.SettingsSectionTitle>
      {badge ? <S.SettingsSectionBadge>{badge}</S.SettingsSectionBadge> : null}
    </S.SettingsSectionHeader>
  );
}
