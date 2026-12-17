import { styled } from "styled-components";

export const SettingsBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["5x"]};

  width: 100%;
  padding: ${({ theme }) => theme.sizing["6x"]};

  overflow-y: auto;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: ${({ theme }) => theme.sizing["6x"]} ${({ theme }) => theme.sizing["2x"]};
  }
`;

export const SettingsKeyValue = styled.code`
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  overflow-wrap: anywhere;
  word-break: break-all;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamilyMono};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.6;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const SettingsSection = styled.section`
  display: flex;
  flex-direction: column;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

interface InterfaceSettingsStatusTagProps {
  $isOnline: boolean;
}

export const SettingsStatusTag = styled.span<InterfaceSettingsStatusTagProps>`
  flex-shrink: 0;

  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid
    ${({ theme, $isOnline }) => ($isOnline ? theme.colors.semantic.success : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme, $isOnline }) => ($isOnline ? theme.colors.semantic.success : theme.colors.text.muted)};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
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

  width: ${({ theme }) => theme.sizing["10x"]};
  height: ${({ theme }) => theme.sizing["6x"]};
  padding: ${({ theme }) => theme.sizing["1x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid
    ${({ theme, $isEnabled }) => ($isEnabled ? theme.colors.accent.default : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme, $isEnabled }) => ($isEnabled ? theme.colors.accent.muted : theme.colors.background.inset)};
`;

export const SettingsStaticSwitchThumb = styled.span`
  width: ${({ theme }) => theme.sizing["3x"]};
  height: ${({ theme }) => theme.sizing["3x"]};

  background: ${({ theme }) => theme.colors.text.primary};
`;

export const SettingsValuePill = styled.span`
  flex-shrink: 0;

  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
`;

export const SettingsRowActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["2x"]};
  flex-shrink: 0;
`;

export const SettingsLanguageList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.sizing["3x"]};
`;

interface InterfaceSettingsLanguageOptionProps {
  $isSelected: boolean;
}

export const SettingsLanguageOption = styled.button<InterfaceSettingsLanguageOptionProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid
    ${({ theme, $isSelected }) => ($isSelected ? theme.colors.accent.default : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.accent.muted : theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;

export const SettingsLanguageFlag = styled.img`
  width: ${({ theme }) => theme.sizing["6x"]};
  height: ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  object-fit: cover;
  flex-shrink: 0;
`;

export const SettingsLanguageName = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
  white-space: nowrap;
`;

export const SettingsThemeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.sizing["3x"]};
`;

interface InterfaceSettingsThemeOptionProps {
  $isSelected: boolean;
}

export const SettingsThemeOption = styled.button<InterfaceSettingsThemeOptionProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  min-width: ${({ theme }) => theme.sizing["35x"]};
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid
    ${({ theme, $isSelected }) => ($isSelected ? theme.colors.accent.default : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.accent.muted : theme.colors.background.surface};
  color: ${({ theme, $isSelected }) => ($isSelected ? theme.colors.accent.hover : theme.colors.text.primary)};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.accent.hover};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;

export const SettingsThemeOptionLabel = styled.span`
  color: inherit;

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
  white-space: nowrap;
`;
