import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { ConfigurationError } from "@/shared/errors";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SETTINGS_CONSTANT } from "../../constants/settings.constant";
import { SettingsButton } from "../../styles/settingsButton.style";
import { LoggerService } from "@/shared/services/logger.service";
import * as P from "../../styles/settingsPanel.style";
import * as S from "../../styles/settingsSpec.style";
import { ArrowLeft, KeyRound } from "lucide-react";
import { toHex } from "@/shared/utils/bytes.util";
import { useCallback } from "react";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

const logger = new LoggerService("KeysSettingPage");

export function KeysSettingPage() {
  const { exportPairKey, peerPairKey } = usePeerPairKeyContext();

  const publicKeyHex = peerPairKey === null ? null : toHex(peerPairKey.publicKey);
  const privateKeyHex = peerPairKey === null ? null : toHex(peerPairKey.privateKey);

  const privateKeyPreviewLength = SETTINGS_CONSTANT.PRIVATE_KEY_PREVIEW_LENGTH;

  const privateKeyPreview = privateKeyHex === null ? null : privateKeyHex.slice(0, privateKeyPreviewLength) + "....";

  const onCopyPairKey = useCallback(() => {
    notificationService.confirmation(
      "Copiar o par de chaves? O conteúdo inclui a chave privada. Não compartilhe e evite colar em locais inseguros.",
      {
        acceptLabel: "Copiar",
        rejectLabel: "Cancelar",
        closeOnAccept: false,
        onAccept: async () => {
          const notificationId = notificationService.loading("Copiando par de chaves...", "copyPairKey");

          try {
            const keys = exportPairKey();

            if (keys === null) throw new ConfigurationError("Par de chaves não disponível.");

            await navigator.clipboard.writeText(keys);

            notificationService.success("Par de chaves copiado. Proteja esse conteúdo.", notificationId);
          } catch (erro) {
            logger.error("Falha ao copiar par de chaves.", erro);
            notificationService.error("Não foi possível copiar o par de chaves.", notificationId);
          }
        },
      },
    );
  }, [exportPairKey]);

  const onExportPairKey = useCallback(() => {
    notificationService.confirmation(
      "Exportar o par de chaves? O arquivo incluirá a chave privada em texto. Guarde-o em local seguro.",
      {
        acceptLabel: "Exportar",
        rejectLabel: "Cancelar",
        closeOnAccept: false,
        onAccept: () => {
          const notificationId = notificationService.loading("Gerando arquivo ...", "exportPairKey");

          try {
            const keys = exportPairKey();

            if (keys === null) throw new ConfigurationError("Par de chaves não disponível.");

            const blob = new Blob([keys], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = "pairKey.txt";

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            URL.revokeObjectURL(url);

            notificationService.success("Par de chaves exportado. Guarde o arquivo com segurança.", notificationId);
          } catch (erro) {
            logger.error("Falha ao exportar par de chaves.", erro);
            notificationService.error("Não foi possível exportar o par de chaves.", notificationId);
          }
        },
      },
    );
  }, [exportPairKey]);

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to={ROUTE_CONSTANT.SETTINGS} aria-label="Voltar para configurações">
          <ArrowLeft size={20} />
        </P.BackToSettingsLink>
        <SettingHeaderComponent Icon={KeyRound} description="Configurações das Chaves" title="Chaves" />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent title="Informações das chaves" badge="Somente local" />

          <SettingsRowComponent
            $stacked
            title="Chave pública"
            description="Usada por outros dispositivos para identificar este par de chaves."
          >
            <S.SettingsKeyValue>{publicKeyHex ?? "—"}</S.SettingsKeyValue>
          </SettingsRowComponent>

          <SettingsRowComponent
            $stacked
            title="Chave privada"
            description="Armazenada localmente neste dispositivo (sem proteção em repouso, por decisão atual do MVP). Nunca é exibida por completo."
          >
            <S.SettingsKeyValue>{privateKeyPreview ?? "—"}</S.SettingsKeyValue>
          </SettingsRowComponent>
        </S.SettingsSection>

        <S.SettingsSection>
          <SettingsSectionHeaderComponent title="Gerenciar suas chaves de peer" />

          <SettingsRowComponent title="Exportar par de chaves" description="Exporte as chaves deste dispositivo.">
            <S.SettingsRowActions>
              <SettingsButton type="button" onClick={onExportPairKey}>
                Exportar chaves
              </SettingsButton>
              <SettingsButton type="button" onClick={onCopyPairKey}>
                Copiar Chaves
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
