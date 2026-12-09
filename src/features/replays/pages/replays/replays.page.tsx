import type { AuthenticateStatusType, ConnectionStatusType } from "../../types/replay.type";
import { AddReplayPopupComponent } from "../../components/addReplayPopup/addReplayPopup.component";
import { notificationService } from "@/shared/services/notification.service";
import { useReplayManager } from "../../contexts/replayManager.context";
import { useReplays } from "../../hooks/useReplays.hook";
import { useState } from "react";
import * as lucide from "lucide-react";
import * as S from "./replays.style";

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

export function ReplaysPage() {
  const replayManager = useReplayManager();
  const replays = useReplays();

  const [isAddPopupOpen, setIsAddPopupOpen] = useState<boolean>(false);

  function handleRemoveReplay(id: string) {
    if (!replayManager.remove(id)) return;
    notificationService.success(`Replay "${id}" removido.`);
  }

  return (
    <S.Page aria-label="Gerenciar replays">
      <S.Header>
        <S.HeaderText>
          <S.Title>Replays</S.Title>
          <S.Description>Gerencie os replicadores conectados ao aplicativo.</S.Description>
        </S.HeaderText>

        <S.AddButton type="button" onClick={() => setIsAddPopupOpen(true)}>
          <lucide.Plus size={16} />
          Adicionar replay
        </S.AddButton>
      </S.Header>

      <S.Section>
        <S.SectionHeader>
          <S.SectionTitle>Replicadores</S.SectionTitle>
          <S.SectionBadge>
            {replays.length} {replays.length === 1 ? "item" : "itens"}
          </S.SectionBadge>
        </S.SectionHeader>

        {replays.length === 0 ? (
          <S.EmptyState>Nenhum replay adicionado. Use o botão acima para conectar uma nova instância.</S.EmptyState>
        ) : (
          <S.List>
            {replays.map((replay) => {
              const AuthenticationIcon = authenticateStatusIconMap[replay.authenticateStatus];
              const ConnectionIcon = connectionStatusIconMap[replay.connectionStatus];

              return (
                <S.ReplayRow key={replay.id}>
                  <S.ReplayMain>
                    <S.ReplayId>{replay.id}</S.ReplayId>
                    <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
                  </S.ReplayMain>

                  <S.InfoColumn>
                    <S.InfoLabel>Conexão</S.InfoLabel>
                    <S.StatusValue $tone={connectionStatusToneMap[replay.connectionStatus]}>
                      <ConnectionIcon size={15} />
                      <S.StatusText>{connectionStatusLabelMap[replay.connectionStatus]}</S.StatusText>
                    </S.StatusValue>
                  </S.InfoColumn>

                  <S.InfoColumn>
                    <S.InfoLabel>Autenticação</S.InfoLabel>
                    <S.StatusValue $tone={authenticateStatusToneMap[replay.authenticateStatus]}>
                      <AuthenticationIcon size={15} />
                      <S.StatusText>{authenticateStatusLabelMap[replay.authenticateStatus]}</S.StatusText>
                    </S.StatusValue>
                  </S.InfoColumn>

                  <S.Actions>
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
                </S.ReplayRow>
              );
            })}
          </S.List>
        )}
      </S.Section>

      <AddReplayPopupComponent isOpen={isAddPopupOpen} onClose={() => setIsAddPopupOpen(false)} />
    </S.Page>
  );
}
