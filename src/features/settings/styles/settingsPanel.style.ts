import { NavLink } from "react-router";
import { styled } from "styled-components";

export const RowAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: ${({ theme }) => theme.sizing["10x"]};
  height: ${({ theme }) => theme.sizing["10x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.accent.hover};
`;

export const DetailTopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-shrink: 0;
  gap: ${({ theme }) => theme.sizing["4x"]};

  height: ${({ theme }) => theme.sizing["15x"]};
  padding: 0 ${({ theme }) => theme.sizing["6x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background-color: ${({ theme }) => theme.colors.background.subtle};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: 0 ${({ theme }) => theme.sizing["2x"]};
  }
`;

export const BackToSettingsLink = styled(NavLink)`
  display: none;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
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
      outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
      outline-offset: ${({ theme }) => theme.borderWidth.default};
    }
  }
`;
