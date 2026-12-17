import { styled } from "styled-components";

export const EmptyHeader = styled.div`
  flex-shrink: 0;

  height: 60px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const EmptyPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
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
