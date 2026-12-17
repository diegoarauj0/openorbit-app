import { styled } from "styled-components";

export const Details = styled.section`
  display: flex;
  flex: 1;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const DetailsHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
`;

export const DetailsHeaderMain = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  min-width: 0;
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["2x"]};
  flex-shrink: 0;

  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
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
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;

export const DetailsTitle = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const DetailsBadge = styled.span`
  flex-shrink: 0;

  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;
`;

export const DetailsBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["4x"]};

  min-height: 0;
  padding: ${({ theme }) => theme.sizing["5x"]};

  overflow-y: auto;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};
`;

export const FieldLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;
`;

export const KeyValue = styled.code`
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  overflow-wrap: anywhere;
  word-break: break-all;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamilyMono};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.6;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const ReplayValue = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.inset};
`;

export const ReplayId = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const ReplayUrl = styled.span`
  overflow-wrap: anywhere;
  word-break: break-all;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.5;
`;

export const Actions = styled.div`
  display: flex;
  flex-shrink: 0;

  padding: 0 ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["5x"]};
`;

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  width: 100%;
  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["5x"]};
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent.active};
    box-shadow: 0 0 ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:disabled {
    opacity: 0.55;

    cursor: not-allowed;
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;
