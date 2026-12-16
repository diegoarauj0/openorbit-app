import type { AuthenticateStatusType, ConnectionStatusType } from "@/shared/lib/openorbit-client/replay/replay.type";
import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { notificationService } from "@/shared/services/notification.service";
import { useReplayManagerContext } from "../../contexts/replayManager.context";
import * as S from "./replayItem.component.styled";
import * as lucide from "lucide-react";
import { useCallback } from "react";

const authenticateStatusIconMap: Record<AuthenticateStatusType, typeof lucide.ShieldCheck> = {
  authenticated: lucide.ShieldCheck,
  authenticating: lucide.LoaderCircle,
  unauthenticated: lucide.ShieldX,
};

const connectionStatusLabelMap: Record<ConnectionStatusType, string> = {
  connected: "Conectado",
  connecting: "Conectando",
  reconnecting: "Reconectando",
  closed: "Desconectado",
};

const connectionStatusToneMap: Record<ConnectionStatusType, "success" | "warning" | "danger" | "muted"> = {
  connected: "success",
  connecting: "warning",
  reconnecting: "warning",
  closed: "muted",
};

const connectionStatusIconMap: Record<ConnectionStatusType, typeof lucide.Wifi> = {
  connected: lucide.Wifi,
  connecting: lucide.LoaderCircle,
  reconnecting: lucide.RefreshCw,
  closed: lucide.WifiOff,
};

const authenticateStatusLabelMap: Record<AuthenticateStatusType, string> = {
  authenticated: "Autenticado",
  authenticating: "Autenticando",
  unauthenticated: "Não autenticado",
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

  const handleRemoveReplay = useCallback(
    (id: string): void => {
      notificationService.confirmation(
        `Remover o replay "${id}"? A conexão será encerrada e ele será removido da lista salva.`,
        {
          acceptLabel: "Remover",
          rejectLabel: "Cancelar",
          onAccept: () => {
            if (!removeReplay(id)) {
              notificationService.error(`Não foi possível remover o replay "${id}".`);
              return;
            }
            notificationService.success(`Replay "${id}" removido.`);
          },
        },
      );
    },
    [removeReplay],
  );

  const handleRetryReplay = useCallback(
    (id: string): void => {
      retryReplay(id);
      notificationService.success(`Tentando reconectar o replay "${id}".`);
    },
    [retryReplay],
  );

  const isClosed = replay.connection.connectionStatus === "closed";

  return (
    <S.ReplayItem>
      <S.ReplayMain>
        <S.ReplayId>{replay.id}</S.ReplayId>
        <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
      </S.ReplayMain>

      <S.InfoColumn>
        <S.InfoLabel>Conexão</S.InfoLabel>
        <S.StatusValue $tone={connectionStatusToneMap[replay.connection.connectionStatus]}>
          <ConnectionIcon size={15} />
          <S.StatusText>{connectionStatusLabelMap[replay.connection.connectionStatus]}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.InfoColumn>
        <S.InfoLabel>Autenticação</S.InfoLabel>
        <S.StatusValue $tone={authenticateStatusToneMap[replay.auth.authenticateStatus]}>
          <AuthenticationIcon size={15} />
          <S.StatusText>{authenticateStatusLabelMap[replay.auth.authenticateStatus]}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.Actions>
        {isClosed && (
          <S.ActionButton type="button" title="Tentar reconectar" onClick={() => handleRetryReplay(replay.id)}>
            <lucide.RefreshCw size={14} />
            Reconectar
          </S.ActionButton>
        )}

        <S.ActionButton
          type="button"
          $variant="danger"
          title="Remover instância"
          onClick={() => handleRemoveReplay(replay.id)}
        >
          <lucide.Trash2 size={14} />
          Remover
        </S.ActionButton>
      </S.Actions>
    </S.ReplayItem>
  );
}
