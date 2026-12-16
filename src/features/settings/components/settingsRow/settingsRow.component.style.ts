import { styled } from "styled-components";

interface InterfaceSettingsRowProps {
  $stacked?: boolean;
}

export const SettingsRow = styled.div<InterfaceSettingsRowProps>`
  display: flex;
  flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};
  align-items: ${({ $stacked }) => ($stacked ? "stretch" : "center")};
  justify-content: space-between;
  gap: ${({ $stacked }) => ($stacked ? "10px" : "16px")};

  padding: 14px 18px;

  & + & {
    border-top: 2px solid ${({ theme }) => theme.colors.border.muted};
  }
`;

export const SettingsRowMain = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;

  min-width: 0;
`;

export const SettingsRowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
`;

export const SettingsRowTitle = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 13px;
  letter-spacing: 0.04em;
`;

export const SettingsRowDescription = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 11px;
  line-height: 1.45;
`;
