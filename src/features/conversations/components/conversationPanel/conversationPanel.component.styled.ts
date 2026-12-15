import { styled } from "styled-components";

interface InterfacePanelProps {
  $isHiddenOnMobile: boolean;
}

export const Panel = styled.section<InterfacePanelProps>`
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: 1060px) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }
`;

export const EmptyHeader = styled.div`
  flex-shrink: 0;

  height: 60px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  min-height: 60px;
  padding: 0 24px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  min-width: 0;
`;

export const BackButton = styled.button`
  display: none;

  padding: 6px 8px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 16px;
  line-height: 1;

  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.focus};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media screen and (max-width: 1060px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 40px;
  height: 40px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
`;

export const AvatarText = styled.span`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.06em;
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  min-width: 0;
`;

export const HeaderName = styled.h2`
  margin: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.03em;
`;

export const HeaderStatus = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 11px;
  letter-spacing: 0.03em;

  &::before {
    width: 6px;
    height: 6px;

    border-radius: 0;

    background: ${({ theme }) => theme.colors.semantic.success};
    content: "";
  }
`;

export const MessagesArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;

  min-height: 0;
  padding: 24px 24px 20px;
  overflow-y: auto;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: 1060px) {
    padding: 18px 14px;
  }
`;

export const DayDivider = styled.div`
  display: flex;
  justify-content: center;

  margin: 4px 0 8px;
`;

export const DayDividerLabel = styled.span`
  padding: 5px 12px;

  border: 1px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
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
  gap: 6px;

  max-width: min(72%, 560px);
  padding: 10px 12px 8px;

  border: 1px solid ${({ $isOwn, theme }) => ($isOwn ? theme.colors.border.focus : theme.colors.border.muted)};
  border-radius: 0;

  background: ${({ $isOwn, theme }) => ($isOwn ? theme.colors.accent.muted : theme.colors.background.surface)};

  @media screen and (max-width: 1060px) {
    max-width: 86%;
  }
`;

export const MessageText = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 12px;
  line-height: 1.7;
  letter-spacing: 0.01em;
  white-space: pre-wrap;
  word-break: break-word;
`;

export const MessageTime = styled.span`
  align-self: flex-end;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.03em;
`;

export const ComposerArea = styled.form`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px 24px;
  margin: 12px;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const ComposerInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 12px 14px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.inset};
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

export const LoadMoreButton = styled.button`
  align-self: center;
  padding: 8px 12px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 10px;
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

export const StateMessage = styled.p`
  margin: 0;
  padding: 12px 0;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 11px;
  letter-spacing: 0.03em;
  text-align: center;
`;

export const EmptyPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1;

  padding: 32px;

  text-align: center;
`;

export const EmptyPanelIcon = styled.div`
  margin-bottom: 8px;

  color: ${({ theme }) => theme.colors.accent.default};

  font-size: 42px;
  line-height: 1;
`;

export const EmptyPanelTitle = styled.h2`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0.06em;
`;

export const EmptyPanelDescription = styled.p`
  margin: 0;
  max-width: 320px;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 12px;
  line-height: 1.7;
`;
