import { styled } from "styled-components";

export const Input = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};
  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  line-height: 1.4;
  caret-color: ${({ theme }) => theme.colors.accent.default};
  box-shadow: inset 0 ${({ theme }) => theme.borderWidth.hairline} ${({ theme }) => theme.sizing["1x"]} rgba(0, 0, 0, 0.45);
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
