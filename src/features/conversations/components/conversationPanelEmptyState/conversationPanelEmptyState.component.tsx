import { useTranslation } from "react-i18next";
import * as S from "./conversationPanelEmptyState.component.style";

export function ConversationPanelEmptyStateComponent() {
  const { t } = useTranslation("conversations");

  return (
    <>
      <S.EmptyHeader aria-hidden="true" />
      <S.EmptyPanel>
        <S.EmptyPanelIcon aria-hidden="true">◎</S.EmptyPanelIcon>
        <S.EmptyPanelTitle>{t("EMPTY_PANEL.TITLE")}</S.EmptyPanelTitle>
        <S.EmptyPanelDescription>{t("EMPTY_PANEL.DESCRIPTION")}</S.EmptyPanelDescription>
      </S.EmptyPanel>
    </>
  );
}
