import type { AuthenticateStatusType, ConnectionStatusType } from "@/shared/lib/openorbit-client/replay/replay.type";
import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { replayManager } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { replayService } from "../../services/replay.service";
import { notificationService } from "@/shared/services/notification.service";
import * as S from "./replayItem.component.style";
import * as lucide from "lucide-react";
import { useTranslation } from "react-i18next";

const authenticateStatusIconMap: Record<AuthenticateStatusType, typeof lucide.ShieldCheck> = {
  authenticated: lucide.ShieldCheck,
  authenticating: lucide.LoaderCircle,
  unauthenticated: lucide.ShieldX,
};

const connectionStatusToneMap: Record<ConnectionStatusType, "success" | "warning" | "danger" | "muted"> = {
  connected: "success",
  connecting: "warning",
  reconnecting: "warning",
  closed: "muted",
};

const connectionStatusIconMap: Record<ConnectionStatusType, typeof lucide.Wifi> = {
  connecting: lucide.LoaderCircle,
  reconnecting: lucide.RefreshCw,
  connected: lucide.Wifi,
  closed: lucide.WifiOff,
};

const authenticateStatusToneMap: Record<AuthenticateStatusType, "success" | "warning" | "danger"> = {
  authenticated: "success",
  authenticating: "warning",
  unauthenticated: "danger",
};

interface InterfaceReplayItemProps {
  replay: ReplayEntry;
}

export function ReplayItemComponent({ replay }: InterfaceReplayItemProps) {
  const { t } = useTranslation("replays");
  const AuthenticationIcon = authenticateStatusIconMap[replay.auth.authenticateStatus];
  const ConnectionIcon = connectionStatusIconMap[replay.connection.connectionStatus];

  function handleRemoveReplay(): void {
    notificationService.confirmation(t("ITEM.REMOVE_CONFIRM_MESSAGE", { name: replay.name }), {
      acceptLabel: t("ITEM.REMOVE_CONFIRM_ACCEPT"),
      rejectLabel: t("ITEM.REMOVE_CONFIRM_REJECT"),
      onAccept: () => {
        if (!replayService.remove(replay.id)) {
          notificationService.error(t("ITEM.REMOVE_ERROR", { name: replay.name }));
          return;
        }
        notificationService.success(t("ITEM.REMOVE_SUCCESS", { name: replay.name }));
      },
    });
  }

  function handleRetryReplay(): void {
    replayManager.retry(replay.id);
    notificationService.success(t("ITEM.RETRY_SUCCESS", { name: replay.name }));
  }

  const isClosed = replay.connection.connectionStatus === "closed";

  return (
    <S.ReplayItem>
      <S.ReplayMain>
        <S.ReplayId>{replay.name}</S.ReplayId>
        <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
      </S.ReplayMain>

      <S.InfoColumn>
        <S.InfoLabel>{t("ITEM.CONNECTION_LABEL")}</S.InfoLabel>
        <S.StatusValue $tone={connectionStatusToneMap[replay.connection.connectionStatus]}>
          <ConnectionIcon size={15} />
          <S.StatusText>{t(`STATUS.CONNECTION.${replay.connection.connectionStatus.toUpperCase()}`)}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.InfoColumn>
        <S.InfoLabel>{t("ITEM.AUTH_LABEL")}</S.InfoLabel>
        <S.StatusValue $tone={authenticateStatusToneMap[replay.auth.authenticateStatus]}>
          <AuthenticationIcon size={15} />
          <S.StatusText>{t(`STATUS.AUTH.${replay.auth.authenticateStatus.toUpperCase()}`)}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.Actions>
        {isClosed && (
          <S.ActionButton type="button" title={t("ITEM.RETRY_TITLE")} onClick={handleRetryReplay}>
            <lucide.RefreshCw size={14} />
            {t("ITEM.RETRY_BUTTON")}
          </S.ActionButton>
        )}

        <S.ActionButton type="button" $variant="danger" title={t("ITEM.REMOVE_TITLE")} onClick={handleRemoveReplay}>
          <lucide.Trash2 size={14} />
          {t("ITEM.REMOVE_BUTTON")}
        </S.ActionButton>
      </S.Actions>
    </S.ReplayItem>
  );
}
