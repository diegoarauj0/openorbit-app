import { styled } from "styled-components";

export const Field = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

`;

export const Label = styled.label`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;
`;

export const Select = styled.select`
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  cursor: pointer;

  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.strong};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }

  &:disabled {
    border-color: ${({ theme }) => theme.colors.border.muted};

    background: ${({ theme }) => theme.colors.background.canvas};
    color: ${({ theme }) => theme.colors.text.disabled};

    cursor: not-allowed;
  }
`;

export const Option = styled.option`
  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.primary};
`;
