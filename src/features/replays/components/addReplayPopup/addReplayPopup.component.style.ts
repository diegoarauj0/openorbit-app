import { styled } from "styled-components";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const FormHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const FormTitle = styled.h2`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const FormDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 12px;
  line-height: 1.5;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const ErrorText = styled.span`
  color: ${({ theme }) => theme.colors.semantic.danger};

  font-size: 11px;
  line-height: 1.4;
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  margin-top: 4px;
`;
