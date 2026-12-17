import { styled } from "styled-components";

interface InterfaceSettingsRowProps {
  $stacked?: boolean;
}

export const SettingsRow = styled.div<InterfaceSettingsRowProps>`
  display: flex;
  flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};
  align-items: ${({ $stacked }) => ($stacked ? "stretch" : "center")};
  justify-content: space-between;
  gap: ${({ $stacked, theme }) => ($stacked ? theme.sizing["3x"] : theme.sizing["4x"])};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  & + & {
    border-top: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  }
`;

export const SettingsRowMain = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};
  flex: 1;

  min-width: 0;
`;

export const SettingsRowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  min-width: 0;
`;

export const SettingsRowTitle = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const SettingsRowDescription = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.45;
`;
