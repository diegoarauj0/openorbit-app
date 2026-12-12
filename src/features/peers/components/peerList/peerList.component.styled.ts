import styled from "styled-components";

export const List = styled.div`
  flex-direction: column;
  display: flex;
`;

export const PeerList = styled.section`
  display: flex;
  flex-direction: column;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const PeerListHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  padding: 14px 18px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
`;

export const Title = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const Badge = styled.span`
  padding: 3px 8px;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  padding: 32px 18px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;

export const RetryButton = styled.button`
  padding: 8px 14px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};

    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;
