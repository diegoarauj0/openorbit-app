import { styled } from "styled-components";

export const Details = styled.section`
  display: flex;
  flex: 1;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const DetailsHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 12px;

  padding: 14px 18px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
`;

export const DetailsHeaderMain = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  padding: 6px 10px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: 10px;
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

export const DetailsTitle = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const DetailsBadge = styled.span`
  flex-shrink: 0;

  padding: 3px 8px;

  border: 2px solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const DetailsBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;

  min-height: 0;
  padding: 18px;

  overflow-y: auto;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const FieldLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const KeyValue = styled.code`
  width: 100%;
  padding: 10px 12px;

  overflow-wrap: anywhere;
  word-break: break-all;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamilyMono};
  font-size: 11px;
  line-height: 1.6;
  letter-spacing: 0.04em;
`;

export const ReplayValue = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  padding: 10px 12px;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
`;

export const ReplayId = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 12px;
  letter-spacing: 0.04em;
`;

export const ReplayUrl = styled.span`
  overflow-wrap: anywhere;
  word-break: break-all;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 11px;
  line-height: 1.5;
`;

export const Actions = styled.div`
  display: flex;
  flex-shrink: 0;

  padding: 0 18px 18px;
`;

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  width: 100%;
  padding: 14px 20px;

  border: 2px solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent.active};
    box-shadow: 0 0 16px ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:disabled {
    opacity: 0.55;

    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;
