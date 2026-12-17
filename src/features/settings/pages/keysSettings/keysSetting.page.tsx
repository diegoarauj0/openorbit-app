import { SettingsSectionHeaderComponent } from "../../components/settingsSectionHeader/settingsSectionHeader.component";
import { SettingHeaderComponent } from "../../components/settingsHeader/settingsHeader.component";
import { SettingsRowComponent } from "../../components/settingsRow/settingsRow.component";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { notificationService } from "@/shared/services/notification.service";
import { SETTINGS_CONSTANT } from "../../constants/settings.constant";
import { SettingsButton } from "../../styles/settingsButton.style";
import { LoggerService } from "@/shared/services/logger.service";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";
import * as P from "../../styles/settingsPanel.style";
import { ConfigurationError } from "@/shared/errors";
import * as S from "../../styles/settingsSpec.style";
import { ArrowLeft, KeyRound } from "lucide-react";
import { toHex } from "@/shared/utils/bytes.util";
import { useTranslation } from "react-i18next";

const logger = new LoggerService("KeysSettingPage");

export function KeysSettingPage() {
  const { exportPairKey, peerPairKey } = usePeerPairKeyContext();
  const { t } = useTranslation("settings");

  const publicKeyHex = peerPairKey === null ? null : toHex(peerPairKey.publicKey);
  const privateKeyHex = peerPairKey === null ? null : toHex(peerPairKey.privateKey);

  const privateKeyPreviewLength = SETTINGS_CONSTANT.PRIVATE_KEY_PREVIEW_LENGTH;

  const privateKeyPreview = privateKeyHex === null ? null : privateKeyHex.slice(0, privateKeyPreviewLength) + "....";

  function onCopyPairKey() {
    notificationService.confirmation(t("KEYS.COPY_CONFIRMATION_MESSAGE"), {
      acceptLabel: t("KEYS.COPY_CONFIRMATION_ACCEPT"),
      rejectLabel: t("KEYS.COPY_CONFIRMATION_REJECT"),
      closeOnAccept: false,
      onAccept: async () => {
        const notificationId = notificationService.loading(t("KEYS.COPY_LOADING"), "copyPairKey");

        try {
          const keys = exportPairKey();

          if (keys === null) throw new ConfigurationError("Par de chaves não disponível.");

          await navigator.clipboard.writeText(keys);

          notificationService.success(t("KEYS.COPY_SUCCESS"), notificationId);
        } catch (erro) {
          logger.error("Falha ao copiar par de chaves.", erro);
          notificationService.error(t("KEYS.COPY_ERROR"), notificationId);
        }
      },
    });
  }

  function onExportPairKey() {
    notificationService.confirmation(t("KEYS.EXPORT_CONFIRMATION_MESSAGE"), {
      acceptLabel: t("KEYS.EXPORT_CONFIRMATION_ACCEPT"),
      rejectLabel: t("KEYS.EXPORT_CONFIRMATION_REJECT"),
      closeOnAccept: false,
      onAccept: () => {
        const notificationId = notificationService.loading(t("KEYS.EXPORT_LOADING"), "exportPairKey");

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

          notificationService.success(t("KEYS.EXPORT_SUCCESS"), notificationId);
        } catch (erro) {
          logger.error("Falha ao exportar par de chaves.", erro);
          notificationService.error(t("KEYS.EXPORT_ERROR"), notificationId);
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
        <SettingHeaderComponent Icon={KeyRound} description={t("KEYS.HEADER_DESCRIPTION")} title={t("KEYS.HEADER_TITLE")} />
      </P.DetailTopBar>

      <S.SettingsBody>
        <S.SettingsSection>
          <SettingsSectionHeaderComponent
            title={t("KEYS.INFO_SECTION_TITLE")}
            badge={t("KEYS.INFO_SECTION_BADGE")}
          />

          <SettingsRowComponent
            $stacked
            title={t("KEYS.PUBLIC_KEY_ROW_TITLE")}
            description={t("KEYS.PUBLIC_KEY_ROW_DESCRIPTION")}
          >
            <S.SettingsKeyValue>{publicKeyHex ?? "-"}</S.SettingsKeyValue>
          </SettingsRowComponent>

          <SettingsRowComponent
            $stacked
            title={t("KEYS.PRIVATE_KEY_ROW_TITLE")}
            description={t("KEYS.PRIVATE_KEY_ROW_DESCRIPTION")}
          >
            <S.SettingsKeyValue>{privateKeyPreview ?? "-"}</S.SettingsKeyValue>
          </SettingsRowComponent>
        </S.SettingsSection>

        <S.SettingsSection>
          <SettingsSectionHeaderComponent title={t("KEYS.MANAGE_SECTION_TITLE")} />

          <SettingsRowComponent title={t("KEYS.EXPORT_ROW_TITLE")} description={t("KEYS.EXPORT_ROW_DESCRIPTION")}>
            <S.SettingsRowActions>
              <SettingsButton type="button" onClick={onExportPairKey}>
                {t("KEYS.EXPORT_BUTTON")}
              </SettingsButton>
              <SettingsButton type="button" onClick={onCopyPairKey}>
                {t("KEYS.COPY_BUTTON")}
              </SettingsButton>
            </S.SettingsRowActions>
          </SettingsRowComponent>
        </S.SettingsSection>
      </S.SettingsBody>
    </>
  );
}
