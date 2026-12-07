import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SettingsButton } from "../../styles/settingsButton.style";
import * as P from "../../styles/settingsPanel.style";
import * as S from "../../styles/settingsSpec.style";
import { toHex } from "@/shared/utils/bytes.util";
import { KeyRound } from "lucide-react";
import { useCallback } from "react";

const PRIVATE_KEY_PREVIEW_LENGTH = 8;

export function KeysSettingPage() {
  const { exportPairKey, deletePairKey, peerPairKey } = usePeerPairKeyContext();

  const publicKeyHex = peerPairKey === null ? null : toHex(peerPairKey.publicKey);
  const privateKeyHex = peerPairKey === null ? null : toHex(peerPairKey.privateKey);
  const privateKeyPreview =
    privateKeyHex === null
      ? null
      : `${privateKeyHex.slice(0, PRIVATE_KEY_PREVIEW_LENGTH)}...${privateKeyHex.slice(-PRIVATE_KEY_PREVIEW_LENGTH)}`;

  const onDeletePairKey = useCallback(async () => {
    try {
      await deletePairKey();
      notificationService.success("Par de chaves deletado com sucesso.");
    } catch (erro) {
      console.error("Falha ao deletar par de chaves:", erro);
      notificationService.error("Não foi possível deletar o par de chaves.");
    }
  }, [deletePairKey]);

  const onCopyPairKey = useCallback(async () => {
    const notificationId = notificationService.loading("Copiando par de chaves...");

    try {
      const keys = exportPairKey();

      if (keys === null) throw new Error("Par de chaves não disponível.");

      await navigator.clipboard.writeText(keys);

      notificationService.success("Par de chaves copiado com sucesso.", notificationId);
    } catch (erro) {
      console.error("Falha ao copiar par de chaves:", erro);
      notificationService.error("Não foi possível copiar o par de chaves.", notificationId);
    }
  }, [exportPairKey]);

  const onExportPairKey = useCallback(() => {
    try {
      const keys = exportPairKey();

      if (keys === null) throw new Error("Par de chaves não disponível.");

      const blob = new Blob([keys], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "pairKey.txt";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      notificationService.success("Par de chaves exportado com sucesso.");
    } catch (erro) {
      console.error("Falha ao exportar par de chaves:", erro);
      notificationService.error("Não foi possível exportar o par de chaves.");
    }
  }, [exportPairKey]);

  return (
    <>
      <P.DetailTopBar>
        <P.DetailIdentity>
          <P.RowAvatar aria-hidden="true">
            <KeyRound size={20} />
          </P.RowAvatar>
          <P.DetailTitleGroup>
            <P.DetailTitle>Keys</P.DetailTitle>
            <P.DetailStatus>CONFIGURAÇÕES DAS CHAVES</P.DetailStatus>
          </P.DetailTitleGroup>
        </P.DetailIdentity>
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <S.SettingsSectionHeader>
            <S.SettingsSectionTitle>Informações das chaves</S.SettingsSectionTitle>
            <S.SettingsSectionBadge>Somente local</S.SettingsSectionBadge>
          </S.SettingsSectionHeader>

          <S.SettingsRow $stacked>
            <S.SettingsRowText>
              <S.SettingsRowName>Chave pública</S.SettingsRowName>
              <S.SettingsRowDescription>
                Usada por outros dispositivos para identificar este par de chaves.
              </S.SettingsRowDescription>
            </S.SettingsRowText>
            <S.SettingsKeyValue>{publicKeyHex ?? "—"}</S.SettingsKeyValue>
          </S.SettingsRow>

          <S.SettingsRow $stacked>
            <S.SettingsRowText>
              <S.SettingsRowName>Chave privada</S.SettingsRowName>
              <S.SettingsRowDescription>
                Nunca sai deste dispositivo. Exibida apenas de forma truncada.
              </S.SettingsRowDescription>
            </S.SettingsRowText>
            <S.SettingsKeyValue>{privateKeyPreview ?? "—"}</S.SettingsKeyValue>
          </S.SettingsRow>
        </S.SettingsSection>

        <S.SettingsSection>
          <S.SettingsSectionHeader>
            <S.SettingsSectionTitle>Gerenciar suas chaves de peer</S.SettingsSectionTitle>
          </S.SettingsSectionHeader>

          <S.SettingsRow>
            <S.SettingsRowText>
              <S.SettingsRowName>Exportar par de chaves</S.SettingsRowName>
              <S.SettingsRowDescription>Exporte as chaves deste dispositivo.</S.SettingsRowDescription>
            </S.SettingsRowText>
            <S.SettingsRowActions>
              <SettingsButton type="button" onClick={onExportPairKey}>
                Exportar chaves
              </SettingsButton>
              <SettingsButton type="button" onClick={onCopyPairKey}>
                Copiar Chaves
              </SettingsButton>
            </S.SettingsRowActions>
          </S.SettingsRow>

          <S.SettingsRow>
            <S.SettingsRowText>
              <S.SettingsRowName>Deletar par de chaves</S.SettingsRowName>
              <S.SettingsRowDescription>Delete as chaves deste dispositivo.</S.SettingsRowDescription>
            </S.SettingsRowText>
            <S.SettingsRowActions>
              <SettingsButton type="button" $variant="danger" onClick={onDeletePairKey}>
                Deletar chaves
              </SettingsButton>
            </S.SettingsRowActions>
          </S.SettingsRow>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
