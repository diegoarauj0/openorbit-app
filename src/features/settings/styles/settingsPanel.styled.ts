import { NavLink } from "react-router";
import { styled } from "styled-components";

export const RowAvatar = styled.div`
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

export const DetailTopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-shrink: 0;
  gap: 16px;

  height: 60px;
  padding: 0 24px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background-color: ${({ theme }) => theme.colors.background.subtle};

  @media screen and (max-width: 1060px) {
    padding: 0 6px;
  }
`;

export const BackToSettingsLink = styled(NavLink)`
  display: none;

  @media screen and (max-width: 1060px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    color: ${({ theme }) => theme.colors.text.secondary};
    text-decoration: none;

    transition: color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.accent.hover};
    }

    &:focus-visible {
      outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
      outline-offset: 2px;
    }
  }
`;
