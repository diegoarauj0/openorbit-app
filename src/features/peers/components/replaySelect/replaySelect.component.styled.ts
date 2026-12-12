import styled from "styled-components";

export const Field = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
`;

export const Label = styled.label`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px 14px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: 13px;
  letter-spacing: 0.04em;

  cursor: pointer;

  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.strong};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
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
