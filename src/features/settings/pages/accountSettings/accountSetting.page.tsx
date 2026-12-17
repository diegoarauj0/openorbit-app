import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { replayService } from "@/features/replays/services/replay.service";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SettingsButton } from "../../styles/settingsButton.style";
import { LoggerService } from "@/shared/services/logger.service";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";
import * as P from "../../styles/settingsPanel.style";
import * as S from "../../styles/settingsSpec.style";
import { ArrowLeft, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

const logger = new LoggerService("AccountSettingPage");

export function AccountSettingPage() {
  const { t } = useTranslation("settings");
  const navigate = useNavigate();

  const { deletePairKey } = usePeerPairKeyContext();

  async function clearAllLocalData() {
    replayService.clear();
    await peerStorageService.clear();

    const database = await getOpenOrbitDatabase();
    if (database.objectStoreNames.contains(OPEN_ORBIT_DATABASE.STORE.MESSAGES)) {
      await database.clear(OPEN_ORBIT_DATABASE.STORE.MESSAGES);
    }

    localStorage.clear();
    await deletePairKey();
  }

  function onDeleteAccount() {
    const confirmationId = notificationService.confirmation(t("ACCOUNT.DELETE_CONFIRMATION_MESSAGE"), {
      acceptLabel: t("ACCOUNT.DELETE_CONFIRMATION_ACCEPT"),
      rejectLabel: t("ACCOUNT.DELETE_CONFIRMATION_REJECT"),
      closeOnAccept: false,
      onAccept: async () => {
        notificationService.loading(t("ACCOUNT.DELETE_LOADING"), confirmationId);

        try {
          await clearAllLocalData();
          notificationService.success(t("ACCOUNT.DELETE_SUCCESS"), confirmationId);

          navigate(ROUTE_CONSTANT.AUTH_KEY_SETUP, { replace: true });
        } catch (error) {
          logger.error("Falha ao deletar conta local.", error);
          notificationService.error(t("ACCOUNT.DELETE_ERROR"), confirmationId);
        }
      },
    });
  }

  return (
    <>
      <P.DetailTopBar>
        <P.BackToSettingsLink to={ROUTE_CONSTANT.SETTINGS} aria-label={t("LAYOUT.BACK_TO_SETTINGS_ARIA_LABEL")}>
          <ArrowLeft size={20} />
        </P.BackToSettingsLink>
        <SettingHeaderComponent
          Icon={UserRound}
          description={t("ACCOUNT.HEADER_DESCRIPTION")}
          title={t("ACCOUNT.HEADER_TITLE")}
        />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent
            title={t("ACCOUNT.LOCAL_DATA_SECTION_TITLE")}
            badge={t("ACCOUNT.LOCAL_DATA_SECTION_BADGE")}
          />

          <SettingsRowComponent
            title={t("ACCOUNT.DELETE_ACCOUNT_ROW_TITLE")}
            description={t("ACCOUNT.DELETE_ACCOUNT_ROW_DESCRIPTION")}
          >
            <S.SettingsRowActions>
              <SettingsButton type="button" $variant="danger" onClick={onDeleteAccount}>
                {t("ACCOUNT.DELETE_ACCOUNT_BUTTON")}
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
