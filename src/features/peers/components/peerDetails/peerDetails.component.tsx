import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import type { PeerType } from "../../types/peer.type";
import { ArrowLeft, Plus } from "lucide-react";
import * as S from "./peerDetails.component.styled";

interface InterfacePeerDetailsProps {
  replay: ReplayEntry;
  peer: PeerType;
  onBack: () => void;
}

export function PeerDetailsComponent({ peer, replay, onBack }: InterfacePeerDetailsProps) {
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
        <S.AddButton type="button" title="Funcionalidade em breve">
          <Plus size={16} />
          Adicionar usuário
        </S.AddButton>
      </S.Actions>
    </S.Details>
  );
}
