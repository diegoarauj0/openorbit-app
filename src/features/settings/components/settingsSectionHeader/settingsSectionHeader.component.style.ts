import { styled } from "styled-components";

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
