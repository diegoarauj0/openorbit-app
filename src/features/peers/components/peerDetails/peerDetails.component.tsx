import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { peerHandshakeService } from "../../services/peerHandshake.service";
import { usePeerHandshakeStatus } from "../../hooks/usePeerHandshakeStatus.hook";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peerDetails.component.style";
import { ArrowLeft, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface InterfacePeerDetailsProps {
  replay: ReplayEntry;
  onBack: () => void;
  peer: PeerType;
}

export function PeerDetailsComponent({ peer, replay, onBack }: InterfacePeerDetailsProps) {
  const pendingStatus = usePeerHandshakeStatus(peer.publicKey);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { t } = useTranslation("peers");

  async function handleAddStoredPeer() {
    setErrorMessage(null);

    try {
      await peerHandshakeService.start(peer.publicKey);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t("DETAILS.START_INVITE_ERROR"));
    }
  }

  const isPending = pendingStatus !== null;

  return (
    <S.Details aria-label={t("DETAILS.ARIA_LABEL")}>
      <S.DetailsHeader>
        <S.DetailsHeaderMain>
          <S.BackButton type="button" onClick={onBack} aria-label={t("DETAILS.BACK_ARIA_LABEL")}>
            <ArrowLeft size={16} />
            {t("DETAILS.BACK")}
          </S.BackButton>
          <S.DetailsTitle>{t("DETAILS.TITLE")}</S.DetailsTitle>
        </S.DetailsHeaderMain>

        <S.DetailsBadge>{t("DETAILS.BADGE")}</S.DetailsBadge>
      </S.DetailsHeader>

      <S.DetailsBody>
        <S.Field>
          <S.FieldLabel>{t("DETAILS.PUBLIC_KEY_LABEL")}</S.FieldLabel>
          <S.KeyValue>{peer.publicKey ?? t("DETAILS.PUBLIC_KEY_UNAVAILABLE")}</S.KeyValue>
        </S.Field>

        <S.Field>
          <S.FieldLabel>{t("DETAILS.REPLAY_LABEL")}</S.FieldLabel>
          <S.ReplayValue>
            <S.ReplayId>{replay.name}</S.ReplayId>
            <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
          </S.ReplayValue>
        </S.Field>

        {isPending ? (
          <S.Field>
            <S.FieldLabel>{t("DETAILS.INVITE_STATUS_LABEL")}</S.FieldLabel>
            <S.ReplayId>{t("DETAILS.INVITE_PENDING")}</S.ReplayId>
          </S.Field>
        ) : null}
      </S.DetailsBody>

      <S.Actions>
        {errorMessage ? <S.FieldLabel>{errorMessage}</S.FieldLabel> : null}
        <S.AddButton
          type="button"
          title={t("DETAILS.ADD_BUTTON_TITLE")}
          onClick={() => void handleAddStoredPeer()}
          disabled={isPending}
        >
          <Plus size={16} />
          {isPending ? t("DETAILS.ADD_BUTTON_PENDING") : t("DETAILS.ADD_BUTTON")}
        </S.AddButton>
      </S.Actions>
    </S.Details>
  );
}
