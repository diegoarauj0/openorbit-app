import { NavLink } from "react-router";
import styled from "styled-components";

export const NavRail = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  flex-shrink: 0;
  padding: 18px 10px;
  border-right: 2px solid ${({ theme }) => theme.colors.border.muted};
  background: ${({ theme }) => theme.colors.background.inset};
  user-select: none;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.accent.default} 0%,
      ${({ theme }) => theme.colors.accent.emphasis} 100%
    );
    pointer-events: none;
  }

  @media screen and (max-width: 1060px) {
    grid-row: 2;
  }
`;

export const NavGroup = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: row;
    width: auto;
    gap: 10px;
  }
`;

export const NavItemLink = styled(NavLink)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px 6px;
  border: 2px solid transparent;
  border-radius: ${({ theme }) => theme.radii.small};
  color: ${({ theme }) => theme.colors.text.muted};
  text-decoration: none;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.default};
    background: ${({ theme }) => theme.colors.background.surface};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &.active {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.text.primary};
    box-shadow: 0 0 14px ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  @media screen and (max-width: 1060px) {
    width: 80px;
    border: 0;

    &.active {
      background-color: transparent;
      box-shadow: none;

      border-bottom: 1px solid ${({ theme }) => theme.colors.border.focus};
    }
  }
`;

export const NavLabel = styled.span`
  font-size: 10px;
  letter-spacing: 0.04em;
  line-height: 1;
`;
