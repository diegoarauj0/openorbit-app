import { NavLink } from "react-router";
import { styled } from "styled-components";

export const SideNavigation = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: ${({ theme }) => theme.sizing["6x"]} 0;

  border-right: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    justify-content: space-around;
    grid-row: 2;
    gap: ${({ theme }) => theme.sizing["2x"]};

    min-height: ${({ theme }) => theme.sizing["17x"]};
    padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["3x"]} calc(${({ theme }) => theme.sizing["2x"]} + env(safe-area-inset-bottom));

    border-right: 0;
    border-top: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

    background: ${({ theme }) => theme.colors.background.subtle};
  }
`;

export const Logo = styled.img`
  width: ${({ theme }) => theme.sizing["10x"]};
  margin-bottom: ${({ theme }) => theme.sizing["10x"]};

  filter: ${({ theme }) =>
    theme.mode === "dark"
      ? `invert(1) drop-shadow(0 0 ${theme.sizing["4x"]} ${theme.colors.accent.glow})`
      : `drop-shadow(0 0 ${theme.sizing["4x"]} ${theme.colors.accent.glow})`};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const ItemLink = styled(NavLink)<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin: ${({ theme }) => theme.sizing["3x"]} 0;

  border-left: ${({ theme }) => theme.borderWidth.hairline} solid ${({ $active, theme }) => ($active ? theme.colors.border.focus : "transparent")};

  color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.secondary)};
  text-decoration: none;

  &:hover {
    border-left: ${({ theme }) => theme.borderWidth.hairline} solid
      ${({ $active, theme }) => ($active ? theme.colors.border.focus : theme.colors.border.default)};
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    flex: 1;
    gap: ${({ theme }) => theme.sizing["1x"]};

    min-width: 0;
    max-width: ${({ theme }) => theme.sizing["30x"]};
    height: auto;
    margin: 0;
    padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["3x"]};

    border-left: 0;
    border-radius: ${({ theme }) => theme.radii.small};

    background: ${({ $active, theme }) => ($active ? theme.colors.accent.muted : "transparent")};
    color: ${({ $active, theme }) => ($active ? theme.colors.accent.hover : theme.colors.text.secondary)};

    &:hover {
      border-left: none;
      border-bottom: none;

      background: ${({ theme, $active }) => ($active ? theme.colors.accent.muted : theme.colors.background.surface)};
      color: ${({ theme }) => theme.colors.accent.hover};
    }
  }
`;

export const NavIcon = styled.span<{ $src: string }>`
  display: block;

  width: 80%;
  height: ${({ theme }) => theme.sizing["8x"]};
  margin-bottom: ${({ theme }) => theme.sizing["1x"]};

  background-color: currentColor;

  -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
  mask: url("${({ $src }) => $src}") center / contain no-repeat;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    width: ${({ theme }) => theme.sizing["6x"]};
    height: ${({ theme }) => theme.sizing["6x"]};
    margin-bottom: 0;
  }
`;

export const NavLabel = styled.span<{ $active: boolean }>`
  color: ${({ $active, theme }) => ($active ? theme.colors.primary.border : theme.colors.text.muted)};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;

    max-width: 100%;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    color: inherit;

    font-size: ${({ theme }) => theme.typography.fontSize.small};
    line-height: 1.2;
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing["1x"]};
  }
`;
