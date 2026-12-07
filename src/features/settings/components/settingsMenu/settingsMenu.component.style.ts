import { NavLink } from "react-router";
import styled, { css } from "styled-components";
import { Input } from "@/shared/styles/inputs.styles";

export const MenuPane = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  flex-shrink: 0;
  min-height: 0;
  border-right: 2px solid ${({ theme }) => theme.colors.border.muted};
  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const MenuHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px 14px;

  @media screen and (max-width: 900px) {
    display: none;
  }
`;

export const MenuTitle = styled.h1`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  max-width: 100%;
  overflow-x: hidden;
`;

export const SearchWrapper = styled.div`
  padding: 0 20px 14px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  @media screen and (max-width: 1060px) {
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
  left: 12px;
  display: inline-flex;
  color: ${({ theme }) => theme.colors.text.muted};
  pointer-events: none;
`;

export const SearchInput = styled(Input)`
  padding: 10px 12px 10px 38px;
  font-size: 12px;
`;

export const ScrollArea = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const CategoryNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const sharedRowStyles = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border: 2px solid transparent;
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
`;

export const StaticCategoryRow = styled.div`
  ${sharedRowStyles}
`;

export const CategoryNavLink = styled(NavLink)`
  ${sharedRowStyles}

  &.active {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
    box-shadow: 0 0 12px ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &.active:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;

export const RowBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

export const RowTitle = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 13px;
  letter-spacing: 0.04em;
`;

export const RowSubtitle = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 11px;

  @media screen and (max-width: 1060px) {
    display: none;
  }
`;

export const RowChevron = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  color: ${({ theme }) => theme.colors.text.muted};
`;
