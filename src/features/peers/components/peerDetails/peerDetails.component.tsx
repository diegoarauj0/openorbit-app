import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { peerHandshakeService } from "../../services/peerHandshake.service";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peerDetails.component.styled";
import { ArrowLeft, Plus } from "lucide-react";

interface InterfacePeerDetailsProps {
  replay: ReplayEntry;
  onBack: () => void;
  peer: PeerType;
}

export function PeerDetailsComponent({ peer, replay, onBack }: InterfacePeerDetailsProps) {
  async function handleAddStoredPeer() {
    peerHandshakeService.start(peer.publicKey);
  }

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
            <S.ReplayId>{replay.id}</S.ReplayId>
            <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
          </S.ReplayValue>
        </S.Field>
      </S.DetailsBody>

      <S.Actions>
        <S.AddButton type="button" title="Adicionar novo peer" onClick={handleAddStoredPeer}>
          <Plus size={16} />
          Adicionar usuário
        </S.AddButton>
      </S.Actions>
    </S.Details>
  );
}
