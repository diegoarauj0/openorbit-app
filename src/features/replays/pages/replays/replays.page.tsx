import { AddReplayPopupComponent } from "../../components/addReplayPopup/addReplayPopup.component";
import { ReplayListComponent } from "../../components/replayList/replayList.component";
import { useReplays } from "../../hooks/useReplays.hook";
import { useTranslation } from "react-i18next";
import * as S from "./replays.page.style";
import * as lucide from "lucide-react";
import { useState } from "react";

export function ReplaysPage() {
  const replays = useReplays();
  const { t } = useTranslation("replays");
  const [isAddPopupOpen, setIsAddPopupOpen] = useState<boolean>(false);

  return (
    <S.Page aria-label={t("PAGE.ARIA_LABEL")}>
      <S.Header>
        <S.HeaderText>
          <S.Title>{t("PAGE.TITLE")}</S.Title>
          <S.Description>{t("PAGE.DESCRIPTION")}</S.Description>
        </S.HeaderText>

        <S.AddButton type="button" onClick={() => setIsAddPopupOpen(true)}>
          <lucide.Plus size={16} />
          {t("PAGE.ADD_BUTTON")}
        </S.AddButton>
      </S.Header>

      <S.Section>
        <S.SectionHeader>
          <S.SectionTitle>{t("PAGE.SECTION_TITLE")}</S.SectionTitle>
          <S.SectionBadge>
            {t(replays.length === 1 ? "PAGE.BADGE_ONE" : "PAGE.BADGE_OTHER", { count: replays.length })}
          </S.SectionBadge>
        </S.SectionHeader>

        <ReplayListComponent />
      </S.Section>

      <AddReplayPopupComponent isOpen={isAddPopupOpen} onClose={() => setIsAddPopupOpen(false)} />
    </S.Page>
  );
}
