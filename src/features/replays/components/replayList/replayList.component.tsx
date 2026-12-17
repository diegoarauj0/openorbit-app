import { useReplays } from "../../hooks/useReplays.hook";
import { ReplayItemComponent } from "../replayItem/replayItem.component";
import { useTranslation } from "react-i18next";
import * as S from "./replayList.component.style";

export function ReplayListComponent() {
  const replays = useReplays();
  const { t } = useTranslation("replays");

  if (replays.length === 0) {
    return <S.EmptyState>{t("LIST.EMPTY")}</S.EmptyState>;
  }

  return (
    <S.List>
      {replays.map((replay) => (
        <ReplayItemComponent key={replay.id} replay={replay} />
      ))}
    </S.List>
  );
}
