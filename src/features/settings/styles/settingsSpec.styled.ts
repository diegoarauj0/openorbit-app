import { styled } from "styled-components";

export const SettingsBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  width: 100%;
  padding: 24px;

  overflow-y: auto;

  @media screen and (max-width: 1060px) {
    padding: 24px 6px;
  }
`;

export const SettingsKeyValue = styled.code`
  width: 100%;
  padding: 10px 12px;

  overflow-wrap: anywhere;
  word-break: break-all;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamilyMono};
  font-size: 11px;
  line-height: 1.6;
  letter-spacing: 0.04em;
`;

export const SettingsSection = styled.section`
  display: flex;
  flex-direction: column;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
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
  display: inline-flex;
  align-items: center;
  justify-content: ${({ $isEnabled }) => ($isEnabled ? "flex-end" : "flex-start")};
  flex-shrink: 0;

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
