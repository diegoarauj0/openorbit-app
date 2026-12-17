import { styled } from "styled-components";

export const SettingsSectionHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
`;

export const SettingsSectionTitle = styled.h3`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const SettingsSectionBadge = styled.span`
  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
  text-transform: uppercase;
`;
