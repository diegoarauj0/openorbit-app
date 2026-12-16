import { styled } from "styled-components";

export const ContentAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 40px;
  height: 40px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.accent.hover};
`;

export const SettingsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;
`;

export const Title = styled.h2`
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const Description = styled.span`
  color: ${({ theme }) => theme.colors.accent.default};

  font-size: 11px;
  letter-spacing: 0.06em;
`;
