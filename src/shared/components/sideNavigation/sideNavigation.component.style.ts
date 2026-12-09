import { NavLink } from "react-router";
import styled from "styled-components";

export const SideNavigation = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 24px 0px;

  border-right: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: 1060px) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    justify-content: space-around;
    grid-row: 2;
    gap: 8px;

    min-height: 68px;
    padding: 8px 12px calc(8px + env(safe-area-inset-bottom));

    border-right: 0px;
    border-top: 2px solid ${({ theme }) => theme.colors.border.muted};

    background: ${({ theme }) => theme.colors.background.subtle};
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
  margin: 10px 0px;

  border-left: 1px solid ${({ $active, theme }) => ($active ? theme.colors.border.focus : "transparent")};

  color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.muted)};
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
    flex: 1;
    gap: 4px;

    min-width: 0;
    max-width: 120px;
    height: auto;
    margin: 0;
    padding: 8px 10px;

    border-left: 0px;
    border-radius: ${({ theme }) => theme.radii.small};

    background: ${({ $active, theme }) => ($active ? theme.colors.accent.muted : "transparent")};
    color: ${({ $active, theme }) => ($active ? theme.colors.accent.hover : theme.colors.text.muted)};

    svg {
      width: 22px;
      height: 22px;
      margin-bottom: 0px;

      border-left: 0px;

      color: ${({ $active, theme }) => ($active ? theme.colors.accent.hover : theme.colors.text.muted)};
    }

    &:hover {
      border-left: none;
      border-bottom: none;

      background: ${({ theme, $active }) => ($active ? theme.colors.accent.muted : theme.colors.background.surface)};
      color: ${({ theme }) => theme.colors.accent.hover};

      svg {
        color: ${({ theme }) => theme.colors.accent.hover};
      }
    }
  }
`;

export const NavLabel = styled.span<{ $active: boolean }>`
  color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.muted)};

  font-size: 12px;
  line-height: 1;
  letter-spacing: 0.04em;

  @media screen and (max-width: 1060px) {
    display: block;

    max-width: 100%;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    color: inherit;

    font-size: 11px;
    line-height: 1.2;
    letter-spacing: 0.02em;
  }
`;
