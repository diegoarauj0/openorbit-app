import { styled } from "styled-components";

export const ComposerArea = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  padding: 16px 24px;

  border-top: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const ComposerInput = styled.input`
  flex: 1;

  min-width: 0;
  padding: 12px 14px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 12px;

  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.border.focus};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

export const SendButton = styled.button`
  flex-shrink: 0;
  padding: 12px 16px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.focus};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;
