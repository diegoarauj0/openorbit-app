import { styled } from "styled-components";

export const MessagesArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["4x"]};
  flex: 1;

  min-height: 0;
  padding: ${({ theme }) => theme.sizing["6x"]};
  overflow-y: auto;
`;

export const LoadMoreButton = styled.button`
  align-self: center;
  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.subtle};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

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

export const StateMessage = styled.p`
  margin: auto;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
  text-align: center;
`;

interface InterfaceMessageRowProps {
  $isOwn: boolean;
}

export const MessageRow = styled.div<InterfaceMessageRowProps>`
  display: flex;
  justify-content: ${({ $isOwn }) => ($isOwn ? "flex-end" : "flex-start")};
`;

interface InterfaceMessageBubbleProps {
  $isOwn: boolean;
}

export const MessageBubble = styled.div<InterfaceMessageBubbleProps>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

  max-width: min(72%, ${({ theme }) => theme.sizing["140x"]});
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ $isOwn, theme }) => ($isOwn ? theme.colors.border.focus : theme.colors.border.muted)};
  border-radius: 0;

  background: ${({ $isOwn, theme }) => ($isOwn ? theme.colors.accent.muted : theme.colors.background.surface)};
`;

export const MessageText = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
`;

export const MessageTime = styled.span`
  display: inline-flex;
  align-items: center;
  align-self: flex-end;
  gap: ${({ theme }) => theme.sizing["1x"]};

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const RetryButton = styled.button`
  align-self: flex-end;
  padding: 0;

  border: 0;
  border-radius: 0;

  background: none;
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.65;
  text-align: right;
  text-decoration: underline;

  cursor: pointer;
`;
