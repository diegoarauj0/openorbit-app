import { Input } from "@/shared/styles/inputs.styles";
import styled, { css } from "styled-components";
import { NavLink } from "react-router";

export const MenuPane = styled.section<{ $outletIsNull: boolean }>`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  width: 100%;
  height: 100%;
  min-height: 0;

  @media screen and (max-width: 1060px) {
    display: ${({ $outletIsNull }) => ($outletIsNull ? "flex" : "none")};
  }
`;

export const MenuHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  min-height: 60px;
  padding: 18px 20px 14px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background-color: ${({ theme }) => theme.colors.background.subtle};

  @media screen and (max-width: 1060px) {
    padding: 20px 16px 16px;
  }
`;

export const MenuHeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  width: 100%;
  min-width: 0;
`;

export const MenuTitle = styled.h1`
  width: 100%;

  overflow-x: hidden;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-align: center;
  text-transform: uppercase;

  @media screen and (max-width: 1060px) {
    text-align: left;
  }
`;

export const MenuDescription = styled.p`
  display: none;

  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 12px;
  line-height: 1.4;
  letter-spacing: 0.04em;

  @media screen and (max-width: 1060px) {
    display: block;
  }
`;

export const SearchWrapper = styled.div`
  margin-top: 24px;
  padding: 0 20px 14px;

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
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;

  min-height: 0;
  padding: 10px;

  overflow-y: auto;

  @media screen and (max-width: 1060px) {
    gap: 10px;

    padding: 16px;
  }
`;

export const SectionLabel = styled.span`
  padding: 0 4px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const CategoryNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media screen and (max-width: 1060px) {
    gap: 10px;
  }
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

  @media screen and (max-width: 1060px) {
    padding: 14px 14px;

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
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;

  min-width: 0;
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
    display: block;
  }
`;

export const RowChevron = styled.span`
  display: inline-flex;
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.text.muted};
`;
