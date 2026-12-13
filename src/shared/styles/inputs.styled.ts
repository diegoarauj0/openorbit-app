import { styled } from "styled-components";

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  caret-color: ${({ theme }) => theme.colors.accent.default};
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
    font-family: ${({ theme }) => theme.typography.fontFamilyMono};
    opacity: 1;
  }

  &:hover:not(:focus):not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.strong};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.text.disabled};
    border-color: ${({ theme }) => theme.colors.border.muted};
    background: ${({ theme }) => theme.colors.background.canvas};
    cursor: not-allowed;
    box-shadow: none;
  }
`;
