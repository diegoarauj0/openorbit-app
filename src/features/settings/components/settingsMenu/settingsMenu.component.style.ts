import { Input } from "@/shared/styles/inputs.style";
import { styled, css } from "styled-components";
import { NavLink } from "react-router";

export const MenuPane = styled.section<{ $outletIsNull: boolean }>`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  width: 100%;
  height: 100%;
  min-height: 0;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $outletIsNull }) => ($outletIsNull ? "flex" : "none")};
  }
`;

export const MenuHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["3x"]};

  min-height: ${({ theme }) => theme.sizing["15x"]};
  padding: ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["4x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background-color: ${({ theme }) => theme.colors.background.subtle};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["4x"]};
  }
`;

export const MenuHeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  width: 100%;
  min-width: 0;
`;

export const MenuTitle = styled.h1`
  width: 100%;

  overflow-x: hidden;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.large};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["7x"]};
  text-align: center;
  text-transform: uppercase;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    text-align: left;
  }
`;

export const MenuDescription = styled.p`
  display: none;

  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.4;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
  }
`;

export const SearchWrapper = styled.div`
  margin-top: ${({ theme }) => theme.sizing["6x"]};
  padding: 0 ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["4x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const SearchField = styled.div`
  position: relative;

  display: flex;
  align-items: center;
`;

export const SearchIconSlot = styled.span`
  position: absolute;
  left: ${({ theme }) => theme.sizing["3x"]};

  display: inline-flex;

  color: ${({ theme }) => theme.colors.text.muted};

  pointer-events: none;
`;

export const SearchInput = styled(Input)`
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["10x"]};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
`;

export const ScrollArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};
  flex: 1;

  min-height: 0;
  padding: ${({ theme }) => theme.sizing["3x"]};

  overflow-y: auto;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    gap: ${({ theme }) => theme.sizing["3x"]};

    padding: ${({ theme }) => theme.sizing["4x"]};
  }
`;

export const SectionLabel = styled.span`
  padding: 0 ${({ theme }) => theme.sizing["1x"]};

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const CategoryNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    gap: ${({ theme }) => theme.sizing["3x"]};
  }
`;

const sharedRowStyles = css`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid transparent;
  border-radius: ${({ theme }) => theme.radii.small};

  text-decoration: none;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.muted};
    background: ${({ theme }) => theme.colors.background.surface};
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["4x"]};

    border-color: ${({ theme }) => theme.colors.border.muted};

    background: ${({ theme }) => theme.colors.background.subtle};
  }
`;

export const StaticCategoryRow = styled.div`
  ${sharedRowStyles}
`;

export const CategoryNavLink = styled(NavLink)`
  ${sharedRowStyles}

  &.active {
    border-color: ${({ theme }) => theme.colors.accent.default};

    background: ${({ theme }) => theme.colors.accent.muted};
    box-shadow: 0 0 ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &.active:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;

export const RowBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};
  flex: 1;

  min-width: 0;
`;

export const RowTitle = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const RowSubtitle = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
  }
`;

export const RowChevron = styled.span`
  display: inline-flex;
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.text.muted};
`;
