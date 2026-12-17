import { styled } from "styled-components";

export const ComposerArea = styled.form`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};
  flex-shrink: 0;

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["6x"]};

  border-top: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const ComposerInput = styled.input`
  flex: 1;

  min-width: 0;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.small};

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
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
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
