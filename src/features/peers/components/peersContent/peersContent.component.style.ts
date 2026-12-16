import { styled } from "styled-components";

export const StatePanel = styled.section`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  min-height: 0;
  padding: 36px 20px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;

export const RetryButton = styled.button`
  padding: 8px 14px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: 11px;
  letter-spacing: 0.08em;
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
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;

export const LoadMoreButton = styled.button`
  flex-shrink: 0;
  width: 100%;
  padding: 12px 18px;

  border: 0;
  border-top: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: 11px;
  letter-spacing: 0.08em;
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
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: -2px;
  }
`;
