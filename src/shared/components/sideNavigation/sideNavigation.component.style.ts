import { NavLink } from "react-router";
import styled from "styled-components";

export const SideNavigation = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 24px 0px;

  border-right: 2px solid ${({ theme }) => theme.colors.border.muted};

  @media screen and (max-width: 1060px) {
    display: flex;
    flex-direction: row;
    justify-content: center;
    grid-row: 2;

    padding: 0px;

    border-right: 0px;
    border-top: 2px solid ${({ theme }) => theme.colors.border.muted};
  }
`;

export const Logo = styled.img`
  width: 40px;
  margin-bottom: 40px;

  filter: invert(1) drop-shadow(0 0 16px ${({ theme }) => theme.colors.accent.glow});

  @media screen and (max-width: 1060px) {
    display: none;
  }
`;

export const ItemLink = styled(NavLink)<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;

  border-left: 1px solid ${({ $active, theme }) => ($active ? theme.colors.border.focus : "transparent")};

  text-decoration: none;

  svg {
    width: 80%;
    height: 30px;
    margin-bottom: 5px;

    border-left: 1px solid transparent;

    color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.muted)};
  }

  &:hover {
    border-left: 1px solid
      ${({ $active, theme }) => ($active ? theme.colors.border.focus : theme.colors.border.default)};
  }

  @media screen and (max-width: 1060px) {
    width: auto;
    height: 100%;

    border-left: 0px;
    border-bottom: 1px solid ${({ $active, theme }) => ($active ? theme.colors.border.focus : "transparent")};

    svg {
      width: 50px;
      height: 70%;
      margin-bottom: 0px;

      border-left: 0px;
    }

    &:hover {
      border-left: none;
      border-bottom: 1px solid
        ${({ $active, theme }) => ($active ? theme.colors.border.focus : theme.colors.border.default)};
    }
  }
`;

export const NavLabel = styled.span<{ $active: boolean }>`
  color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.muted)};

  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.04em;

  @media screen and (max-width: 1060px) {
    display: none;
  }
`;
