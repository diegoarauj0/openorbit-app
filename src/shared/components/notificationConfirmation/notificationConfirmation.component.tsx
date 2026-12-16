import * as S from "./notificationConfirmation.component.styled";
import type { CallbackType } from "@/shared/types/common.type";

interface InterfaceNotificationConfirmationProps {
  onAccept: CallbackType;
  onReject: CallbackType;
  acceptLabel: string;
  rejectLabel: string;
  message: string;
}

export function NotificationConfirmationComponent(props: InterfaceNotificationConfirmationProps) {
  const { message, acceptLabel, rejectLabel, onAccept, onReject } = props;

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
