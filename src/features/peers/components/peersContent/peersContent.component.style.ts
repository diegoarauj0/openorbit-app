import { styled } from "styled-components";

export const StatePanel = styled.section`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  min-height: 0;
  padding: ${({ theme }) => theme.sizing["9x"]} ${({ theme }) => theme.sizing["5x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.6;
  text-align: center;
`;

export const RetryButton = styled.button`
  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};

    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: calc(-1 * ${({ theme }) => theme.borderWidth.default});
  }
`;

export const LoadMoreButton = styled.button`
  flex-shrink: 0;
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["5x"]};

  border: 0;
  border-top: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.accent.hover};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.text.disabled};

    cursor: wait;
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: calc(-1 * ${({ theme }) => theme.borderWidth.default});
  }
`;
