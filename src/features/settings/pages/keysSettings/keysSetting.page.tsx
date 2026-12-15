import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SettingsButton } from "../../styles/settingsButton.styled";
import * as P from "../../styles/settingsPanel.styled";
import * as S from "../../styles/settingsSpec.styled";
import { toHex } from "@/shared/utils/bytes.util";
import { ArrowLeft, KeyRound } from "lucide-react";
import { useCallback } from "react";

const PRIVATE_KEY_PREVIEW_LENGTH = 8;

export function KeysSettingPage() {
  const { exportPairKey, deletePairKey, peerPairKey } = usePeerPairKeyContext();

  const publicKeyHex = peerPairKey === null ? null : toHex(peerPairKey.publicKey);
  const privateKeyHex = peerPairKey === null ? null : toHex(peerPairKey.privateKey);
  const privateKeyPreview = privateKeyHex === null ? null : privateKeyHex.slice(0, PRIVATE_KEY_PREVIEW_LENGTH) + "....";

  const onDeletePairKey = useCallback(() => {
    notificationService.confirmation(
      "Deletar o par de chaves local? Isso removerá sua identidade deste dispositivo e desconectará as sessões autenticadas. Você precisará importar ou gerar novas chaves.",
      {
        acceptLabel: "Deletar chaves",
        rejectLabel: "Cancelar",
        closeOnAccept: false,
        onAccept: async () => {
          const notificationId = notificationService.loading("Deletando par de chaves...", "deletePairKey");

          try {
            await deletePairKey();
            notificationService.success("Par de chaves deletado. Sessões locais foram desconectadas.", notificationId);
          } catch (erro) {
            console.error("Falha ao deletar par de chaves:", erro);
            notificationService.error("Não foi possível deletar o par de chaves.", notificationId);
          }
        },
      },
    );
  }, [deletePairKey]);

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

            if (keys === null) throw new Error("Par de chaves não disponível.");

            await navigator.clipboard.writeText(keys);

            notificationService.success("Par de chaves copiado. Proteja esse conteúdo.", notificationId);
          } catch (erro) {
            console.error("Falha ao copiar par de chaves:", erro);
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

            notificationService.success("Par de chaves exportado. Guarde o arquivo com segurança.", notificationId);
          } catch (erro) {
            console.error("Falha ao exportar par de chaves:", erro);
            notificationService.error("Não foi possível exportar o par de chaves.", notificationId);
          }
        },
      },
    );
  }, [exportPairKey]);

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to="/settings" aria-label="Voltar para configurações">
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

          <SettingsRowComponent title="Deletar par de chaves" description="Delete as chaves deste dispositivo.">
            <S.SettingsRowActions>
              <SettingsButton type="button" $variant="danger" onClick={onDeletePairKey}>
                Deletar chaves
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
