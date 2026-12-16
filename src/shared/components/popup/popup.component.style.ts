import { styled } from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;

  background: ${({ theme }) => theme.colors.background.overlay};
  backdrop-filter: blur(4px);
`;

export const Content = styled.div`
  position: relative;

  width: 100%;
  max-width: 420px;
  max-height: calc(100vh - 48px);
  padding: 32px 24px 24px;

  overflow-y: auto;

  border: 2px solid ${({ theme }) => theme.colors.border.strong};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
  box-shadow: ${({ theme }) => theme.shadows.card};

  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily};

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
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 32px;
  height: 32px;

  border: 0;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: 18px;
  line-height: 1;

  cursor: pointer;

  transition:
    color 0.15s ease,
    background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.accent.hover};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;
