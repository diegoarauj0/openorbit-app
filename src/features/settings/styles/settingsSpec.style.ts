import styled from "styled-components";

export const SettingsBody = styled.div`
  flex-direction: column;
  display: flex;
  gap: 20px;

  overflow-y: auto;

  padding: 24px;

  width: 100%;
`;

export const SettingsSection = styled.section`
  display: flex;
  flex-direction: column;
  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const SettingsSectionHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
`;

export const SettingsSectionTitle = styled.h3`
  color: ${({ theme }) => theme.colors.accent.hover};
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const SettingsSectionBadge = styled.span`
  padding: 3px 8px;
  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

interface InterfaceSettingsRowProps {
  $stacked?: boolean;
}

export const SettingsRow = styled.div<InterfaceSettingsRowProps>`
  display: flex;
  flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};
  align-items: ${({ $stacked }) => ($stacked ? "stretch" : "center")};
  justify-content: space-between;
  gap: ${({ $stacked }) => ($stacked ? "10px" : "16px")};
  padding: 14px 18px;

  & + & {
    border-top: 2px solid ${({ theme }) => theme.colors.border.muted};
  }
`;

export const SettingsKeyValue = styled.code`
  width: 100%;
  padding: 10px 12px;
  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamilyMono};
  font-size: 11px;
  line-height: 1.6;
  letter-spacing: 0.04em;
  overflow-wrap: anywhere;
  word-break: break-all;
`;

export const SettingsRowMain = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
`;

export const SettingsRowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const SettingsRowName = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 13px;
  letter-spacing: 0.04em;
`;

export const SettingsRowDescription = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 11px;
  line-height: 1.45;
`;

interface InterfaceSettingsStatusTagProps {
  $isOnline: boolean;
}

export const SettingsStatusTag = styled.span<InterfaceSettingsStatusTagProps>`
  flex-shrink: 0;
  padding: 3px 8px;
  border: 2px solid
    ${({ theme, $isOnline }) => ($isOnline ? theme.colors.semantic.success : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme, $isOnline }) => ($isOnline ? theme.colors.semantic.success : theme.colors.text.muted)};
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

interface InterfaceSettingsStaticSwitchTrackProps {
  $isEnabled: boolean;
}

export const SettingsStaticSwitchTrack = styled.span<InterfaceSettingsStaticSwitchTrackProps>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: ${({ $isEnabled }) => ($isEnabled ? "flex-end" : "flex-start")};
  width: 38px;
  height: 22px;
  padding: 3px;
  border: 2px solid
    ${({ theme, $isEnabled }) => ($isEnabled ? theme.colors.accent.default : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme, $isEnabled }) => ($isEnabled ? theme.colors.accent.muted : theme.colors.background.inset)};
`;

export const SettingsStaticSwitchThumb = styled.span`
  width: 12px;
  height: 12px;
  background: ${({ theme }) => theme.colors.text.primary};
`;

export const SettingsValuePill = styled.span`
  flex-shrink: 0;
  padding: 5px 10px;
  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 11px;
  letter-spacing: 0.06em;
`;

export const SettingsRowActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;
