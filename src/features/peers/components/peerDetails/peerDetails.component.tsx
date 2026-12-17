import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { peerHandshakeService } from "../../services/peerHandshake.service";
import { usePeerHandshakeStatus } from "../../hooks/usePeerHandshakeStatus.hook";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peerDetails.component.style";
import { ArrowLeft, Plus } from "lucide-react";
import { useState } from "react";

interface InterfacePeerDetailsProps {
  replay: ReplayEntry;
  onBack: () => void;
  peer: PeerType;
}

export function PeerDetailsComponent({ peer, replay, onBack }: InterfacePeerDetailsProps) {
  const pendingStatus = usePeerHandshakeStatus(peer.publicKey);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleAddStoredPeer() {
    setErrorMessage(null);

    try {
      await peerHandshakeService.start(peer.publicKey);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Não foi possível iniciar o convite.");
    }
  }

  const isPending = pendingStatus !== null;

  return (
    <S.Details aria-label="Detalhes do peer selecionado">
      <S.DetailsHeader>
        <S.DetailsHeaderMain>
          <S.BackButton type="button" onClick={onBack} aria-label="Voltar para a lista de peers">
            <ArrowLeft size={16} />
            Voltar
          </S.BackButton>
          <S.DetailsTitle>Peer selecionado</S.DetailsTitle>
        </S.DetailsHeaderMain>

        <S.DetailsBadge>Detalhes</S.DetailsBadge>
      </S.DetailsHeader>

      <S.DetailsBody>
        <S.Field>
          <S.FieldLabel>Chave pública</S.FieldLabel>
          <S.KeyValue>{peer.publicKey ?? "Chave pública indisponível."}</S.KeyValue>
        </S.Field>

        <S.Field>
          <S.FieldLabel>Replay em uso</S.FieldLabel>
          <S.ReplayValue>
            <S.ReplayId>{replay.name}</S.ReplayId>
            <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
          </S.ReplayValue>
        </S.Field>

        {isPending ? (
          <S.Field>
            <S.FieldLabel>Status do convite</S.FieldLabel>
            <S.ReplayId>Convite pendente</S.ReplayId>
          </S.Field>
        ) : null}
      </S.DetailsBody>

      <S.Actions>
        {errorMessage ? <S.FieldLabel>{errorMessage}</S.FieldLabel> : null}
        <S.AddButton type="button" title="Adicionar novo peer" onClick={() => void handleAddStoredPeer()} disabled={isPending}>
          <Plus size={16} />
          {isPending ? "Convite pendente..." : "Adicionar usuário"}
        </S.AddButton>
      </S.Actions>
    </S.Details>
  );
}
