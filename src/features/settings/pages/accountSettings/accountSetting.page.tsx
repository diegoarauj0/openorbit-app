import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { useReplayManagerContext } from "@/features/replays/contexts/replayManager.context";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import { usePeerStorageContext } from "@/features/peers/contexts/peerStorage.context";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SettingsButton } from "../../styles/settingsButton.styled";
import { LoggerService } from "@/shared/services/logger.service";
import * as P from "../../styles/settingsPanel.styled";
import * as S from "../../styles/settingsSpec.styled";
import { ArrowLeft, UserRound } from "lucide-react";
import { useNavigate } from "react-router";
import { useCallback } from "react";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

const logger = new LoggerService("AccountSettingPage");

export function AccountSettingPage() {
  const navigate = useNavigate();

  const { clearReplays } = useReplayManagerContext();
  const { deletePairKey } = usePeerPairKeyContext();
  const { clearPeers } = usePeerStorageContext();

  const clearAllLocalData = useCallback(async () => {
    clearReplays();
    await clearPeers();

    const database = await getOpenOrbitDatabase();
    if (database.objectStoreNames.contains(OPEN_ORBIT_DATABASE.STORE.MESSAGES)) {
      await database.clear(OPEN_ORBIT_DATABASE.STORE.MESSAGES);
    }

    localStorage.clear();
    await deletePairKey();
  }, [clearPeers, clearReplays, deletePairKey]);

  const onDeleteAccount = useCallback(() => {
    const confirmationId = notificationService.confirmation(
      "Deletar conta e sair? Isso apagará chaves, contatos, conversas e replays salvos neste dispositivo. Esta ação não pode ser desfeita.",
      {
        acceptLabel: "Deletar conta e sair",
        rejectLabel: "Cancelar",
        closeOnAccept: false,
        onAccept: async () => {
          notificationService.loading("Apagando dados locais...", confirmationId);

          try {
            await clearAllLocalData();
            notificationService.success("Dados locais apagados. Redirecionando...", confirmationId);

            navigate(ROUTE_CONSTANT.AUTH_KEY_SETUP, { replace: true });
          } catch (error) {
            logger.error("Falha ao deletar conta local.", error);
            notificationService.error("Não foi possível apagar os dados locais.", confirmationId);
          }
        },
      },
    );
  }, [clearAllLocalData, navigate]);

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to={ROUTE_CONSTANT.SETTINGS} aria-label="Voltar para configurações">
          <ArrowLeft size={20} />
        </P.BackToSettingsLink>
        <SettingHeaderComponent Icon={UserRound} description="Gerencie os dados da sua conta local" title="Conta" />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent title="Dados locais" badge="Sensível" />

          <SettingsRowComponent
            title="Deletar conta e sair"
            description="Apaga todas as informações locais deste dispositivo (chaves, contatos, mensagens e replays) e volta para a tela inicial."
          >
            <S.SettingsRowActions>
              <SettingsButton type="button" $variant="danger" onClick={onDeleteAccount}>
                Deletar conta e sair
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
