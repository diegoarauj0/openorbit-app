import type { AuthenticateStatusType, ConnectionStatusType } from "@/shared/lib/openorbit-client/replay/replay.type";
import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { useReplayManagerContext } from "../../contexts/replayManager.context";
import { notificationService } from "@/shared/services/notification.service";
import * as S from "./replayItem.component.style";
import * as lucide from "lucide-react";
import { useCallback } from "react";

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
  const { removeReplay, retryReplay } = useReplayManagerContext();

  const AuthenticationIcon = authenticateStatusIconMap[replay.auth.authenticateStatus];
  const ConnectionIcon = connectionStatusIconMap[replay.connection.connectionStatus];

  const handleRemoveReplay = useCallback((): void => {
    notificationService.confirmation(`Remover o replay "${replay.name}"? A conexão será encerrada e ele será removido da lista salva.`, {
      acceptLabel: "Remover",
      rejectLabel: "Cancelar",
      onAccept: () => {
        if (!removeReplay(replay.id)) {
          notificationService.error(`Não foi possível remover o replay "${replay.name}".`);
          return;
        }
        notificationService.success(`Replay "${replay.name}" removido.`);
      },
    });
  }, [removeReplay, replay.id, replay.name]);

  const handleRetryReplay = useCallback((): void => {
    retryReplay(replay.id);
    notificationService.success(`Tentando reconectar o replay "${replay.name}".`);
  }, [retryReplay, replay.id, replay.name]);

  const isClosed = replay.connection.connectionStatus === "closed";

  return (
    <S.ReplayItem>
      <S.ReplayMain>
        <S.ReplayId>{replay.name}</S.ReplayId>
        <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
      </S.ReplayMain>

      <S.InfoColumn>
        <S.InfoLabel>Conexão</S.InfoLabel>
        <S.StatusValue $tone={connectionStatusToneMap[replay.connection.connectionStatus]}>
          <ConnectionIcon size={15} />
          <S.StatusText>{replay.connection.connectionStatus}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.InfoColumn>
        <S.InfoLabel>Autenticação</S.InfoLabel>
        <S.StatusValue $tone={authenticateStatusToneMap[replay.auth.authenticateStatus]}>
          <AuthenticationIcon size={15} />
          <S.StatusText>{replay.auth.authenticateStatus}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.Actions>
        {isClosed && (
          <S.ActionButton type="button" title="Tentar reconectar" onClick={handleRetryReplay}>
            <lucide.RefreshCw size={14} />
            Reconectar
          </S.ActionButton>
        )}

        <S.ActionButton type="button" $variant="danger" title="Remover instância" onClick={handleRemoveReplay}>
          <lucide.Trash2 size={14} />
          Remover
        </S.ActionButton>
      </S.Actions>
    </S.ReplayItem>
  );
}
