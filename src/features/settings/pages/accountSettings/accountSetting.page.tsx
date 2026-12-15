import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { notificationService } from "@/shared/services/notification.service";
import { SettingsButton } from "../../styles/settingsButton.styled";
import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import * as P from "../../styles/settingsPanel.styled";
import * as S from "../../styles/settingsSpec.styled";
import { ArrowLeft, UserRound } from "lucide-react";
import { useCallback } from "react";
import type { DBSchema } from "idb";

interface LocalSchema extends DBSchema {
  peers: { key: string; value: unknown };
  messages: {
    key: string;
    value: unknown;
    indexes: { byConversationId: string; byConversationOrder: [string, number, string, string] };
  };
}

async function clearAllLocalData(): Promise<void> {
  localStorage.clear();

  const database = await getOpenOrbitDatabase<LocalSchema>();
  const storeNames = [OPEN_ORBIT_DATABASE.STORE.PEERS, OPEN_ORBIT_DATABASE.STORE.MESSAGES] as const;

  await Promise.all(
    storeNames.map(async (storeName) => {
      if (!database.objectStoreNames.contains(storeName)) return;
      await database.clear(storeName);
    }),
  );
}

export function AccountSettingPage() {
  const onDeleteAccount = useCallback(() => {
    notificationService.confirmation(
      "Deletar conta e sair? Isso apagará chaves, contatos, conversas e replays salvos neste dispositivo. Esta ação não pode ser desfeita.",
      {
        acceptLabel: "Deletar conta e sair",
        rejectLabel: "Cancelar",
        closeOnAccept: false,
        onAccept: async () => {
          const notificationId = notificationService.loading("Apagando dados locais...", "deleteAccount");

          try {
            await clearAllLocalData();
            notificationService.success("Dados locais apagados. Redirecionando...", notificationId);
            window.location.replace("/auth/key-setup");
          } catch (error) {
            console.error("Falha ao deletar conta local:", error);
            notificationService.error("Não foi possível apagar os dados locais.", notificationId);
          }
        },
      },
    );
  }, []);

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to="/settings" aria-label="Voltar para configurações">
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
