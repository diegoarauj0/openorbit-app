import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { useReplayItem } from "../../hooks/useReplayItem.hook";
import * as S from "./replayItem.component.style";
import * as lucide from "lucide-react";

interface InterfaceReplayItemProps {
  replay: ReplayEntry;
}

export function ReplayItemComponent({ replay }: InterfaceReplayItemProps) {
  const { t, serverInfo, AuthenticationIcon, ConnectionIcon, connectionTone, authenticateTone, isClosed, handleRemoveReplay, handleRetryReplay } =
    useReplayItem({ replay });

  return (
    <S.ReplayItem>
      <S.ReplayMain>
        <S.ReplayId>{replay.name}</S.ReplayId>
        <S.ReplayUrl title={replay.url}>{replay.url}</S.ReplayUrl>
        {serverInfo && (
          <S.ServerInfoList>
            {serverInfo.server_name && (
              <S.ServerInfoItem>
                <S.ServerInfoLabel>{t("ITEM.SERVER_NAME_LABEL")}</S.ServerInfoLabel>
                <S.ServerInfoValue>{serverInfo.server_name}</S.ServerInfoValue>
              </S.ServerInfoItem>
            )}
            {serverInfo.version && (
              <S.ServerInfoItem>
                <S.ServerInfoLabel>{t("ITEM.VERSION_LABEL")}</S.ServerInfoLabel>
                <S.ServerInfoValue>{serverInfo.version}</S.ServerInfoValue>
              </S.ServerInfoItem>
            )}
            <S.ServerInfoItem>
              <S.ServerInfoLabel>{t("ITEM.PROTOCOL_VERSION_LABEL")}</S.ServerInfoLabel>
              <S.ServerInfoValue>{serverInfo.protocol_version}</S.ServerInfoValue>
            </S.ServerInfoItem>
            {serverInfo.location && (
              <S.ServerInfoItem>
                <S.ServerInfoLabel>{t("ITEM.LOCATION_LABEL")}</S.ServerInfoLabel>
                <S.ServerInfoValue>{serverInfo.location}</S.ServerInfoValue>
              </S.ServerInfoItem>
            )}
          </S.ServerInfoList>
        )}
      </S.ReplayMain>

      <S.InfoColumn>
        <S.InfoLabel>{t("ITEM.CONNECTION_LABEL")}</S.InfoLabel>
        <S.StatusValue $tone={connectionTone}>
          <ConnectionIcon size={15} />
          <S.StatusText>{t(`STATUS.CONNECTION.${replay.connection.connectionStatus.toUpperCase()}`)}</S.StatusText>
        </S.StatusValue>
      </S.InfoColumn>

      <S.InfoColumn>
        <S.InfoLabel>{t("ITEM.AUTH_LABEL")}</S.InfoLabel>
        <S.StatusValue $tone={authenticateTone}>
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
