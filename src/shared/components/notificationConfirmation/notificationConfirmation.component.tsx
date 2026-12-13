import * as S from "./notificationConfirmation.component.styled";

interface InterfaceNotificationConfirmationProps {
  message: string;
  acceptLabel: string;
  rejectLabel: string;
  onAccept: () => void;
  onReject: () => void;
}

export function NotificationConfirmationComponent({
  message,
  acceptLabel,
  rejectLabel,
  onAccept,
  onReject,
}: InterfaceNotificationConfirmationProps) {
  return (
    <S.Content>
      <S.Message>{message}</S.Message>

      <S.Actions>
        <S.ActionButton type="button" $variant="reject" onClick={onReject}>
          {rejectLabel}
        </S.ActionButton>

        <S.ActionButton type="button" $variant="accept" onClick={onAccept}>
          {acceptLabel}
        </S.ActionButton>
      </S.Actions>
    </S.Content>
  );
}
