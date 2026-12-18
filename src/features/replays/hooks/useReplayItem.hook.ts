import type { AuthenticateStatusType, ConnectionStatusType } from "@/shared/lib/openorbit-client/replay/replay.type";
import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { replayManager } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { useReplayServerInfoQuery } from "../queries/useReplayServerInfo.query";
import { notificationService } from "@/shared/services/notification.service";
import * as protocolVersion from "../utils/protocolVersion.util";
import { REPLAY_CONSTANT } from "../constants/replay.constant";
import { replayService } from "../services/replay.service";
import { useTranslation } from "react-i18next";
import * as lucide from "lucide-react";
import { useEffect } from "react";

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

interface InterfaceUseReplayItemProps {
  replay: ReplayEntry;
}

export function useReplayItem({ replay }: InterfaceUseReplayItemProps) {
  const { t } = useTranslation("replays");
  const serverInfoQuery = useReplayServerInfoQuery(replay.url);
  const serverInfo = serverInfoQuery.data;

  useEffect(() => {
    if (
      !serverInfo ||
      typeof serverInfo.protocol_version !== "string" ||
      serverInfo.protocol_version.trim().length === 0
    ) {
      return;
    }

    const compatibility = protocolVersion.compareProtocolVersion(
      REPLAY_CONSTANT.PROTOCOL_VERSION,
      serverInfo.protocol_version,
    );
    
    if (compatibility.status === "compatible" || compatibility.status === "patch-diff") return;

    const key = protocolVersion.buildProtocolCompatibilityKey(replay.id, compatibility);
    if (!protocolVersion.shouldNotifyProtocolCompatibility(key)) return;

    if (compatibility.status === "major-diff") {
      const messageKey =
        compatibility.direction === "server-ahead"
          ? "COMPATIBILITY.MAJOR_INCOMPATIBLE_SERVER_AHEAD"
          : "COMPATIBILITY.MAJOR_INCOMPATIBLE_APP_AHEAD";

      notificationService.error(
        t(messageKey, {
          name: replay.name,
          appVersion: compatibility.appVersion,
          serverVersion: compatibility.serverVersion,
        }),
      );

      replayService.remove(replay.id);
      return;
    }

    const messageKey =
      compatibility.direction === "server-ahead" ? "COMPATIBILITY.MINOR_SERVER_AHEAD" : "COMPATIBILITY.MINOR_APP_AHEAD";
    notificationService.warning(
      t(messageKey, {
        name: replay.name,
        appVersion: compatibility.appVersion,
        serverVersion: compatibility.serverVersion,
      }),
    );
  }, [serverInfo, replay.id, replay.name, t]);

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
  const connectionTone = connectionStatusToneMap[replay.connection.connectionStatus];
  const authenticateTone = authenticateStatusToneMap[replay.auth.authenticateStatus];

  return {
    t,
    serverInfo,
    AuthenticationIcon,
    ConnectionIcon,
    connectionTone,
    authenticateTone,
    isClosed,
    handleRemoveReplay,
    handleRetryReplay,
  };
}
