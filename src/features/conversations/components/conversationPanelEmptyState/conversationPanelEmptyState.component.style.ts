import { styled } from "styled-components";

export const EmptyHeader = styled.div`
  flex-shrink: 0;

  height: ${({ theme }) => theme.sizing["15x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const EmptyPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.sizing["4x"]};
  flex: 1;

  padding: ${({ theme }) => theme.sizing["8x"]};

  text-align: center;
`;

export const EmptyPanelIcon = styled.div`
  margin-bottom: ${({ theme }) => theme.sizing["2x"]};

  color: ${({ theme }) => theme.colors.accent.default};

  font-size: ${({ theme }) => theme.typography.fontSize.display};
  line-height: 1;
`;

export const EmptyPanelTitle = styled.h2`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.large};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
`;

export const EmptyPanelDescription = styled.p`
  margin: 0;
  max-width: ${({ theme }) => theme.sizing["80x"]};

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.7;
`;
