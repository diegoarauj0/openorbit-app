import { styled } from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: ${({ theme }) => theme.sizing["6x"]};

  background: ${({ theme }) => theme.colors.background.overlay};
  backdrop-filter: blur(${({ theme }) => theme.sizing["1x"]});
`;

export const Content = styled.div`
  position: relative;

  width: 100%;
  max-width: ${({ theme }) => theme.sizing["105x"]};
  max-height: calc(100vh - ${({ theme }) => theme.sizing["12x"]});
  padding: ${({ theme }) => theme.sizing["8x"]} ${({ theme }) => theme.sizing["6x"]} ${({ theme }) => theme.sizing["6x"]};

  overflow-y: auto;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.strong};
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

    height: ${({ theme }) => theme.sizing["1x"]};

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
  top: ${({ theme }) => theme.sizing["2x"]};
  right: ${({ theme }) => theme.sizing["2x"]};

  display: flex;
  align-items: center;
  justify-content: center;

  width: ${({ theme }) => theme.sizing["8x"]};
  height: ${({ theme }) => theme.sizing["8x"]};

  border: 0;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.large};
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
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;
