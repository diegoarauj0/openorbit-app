import { AddReplayPopupComponent } from "../../components/addReplayPopup/addReplayPopup.component";
import { ReplayListComponent } from "../../components/replayList/replayList.component";
import { useReplayManager } from "../../contexts/replayManager.context";
import * as lucide from "lucide-react";
import * as S from "./replays.style";
import { useState } from "react";

export function ReplaysPage() {
  const replayManager = useReplayManager();

  const [isAddPopupOpen, setIsAddPopupOpen] = useState<boolean>(false);

  return (
    <S.Page aria-label="Gerenciar replays">
      <S.Header>
        <S.HeaderText>
          <S.Title>Replays</S.Title>
          <S.Description>Gerencie os replicadores conectados ao aplicativo.</S.Description>
        </S.HeaderText>

        <S.AddButton type="button" onClick={() => setIsAddPopupOpen(true)}>
          <lucide.Plus size={16} />
          Adicionar replay
        </S.AddButton>
      </S.Header>

      <S.Section>
        <S.SectionHeader>
          <S.SectionTitle>Replicadores</S.SectionTitle>
          <S.SectionBadge>
            {replayManager.replays.length} {replayManager.replays.length === 1 ? "item" : "itens"}
          </S.SectionBadge>
        </S.SectionHeader>

        <ReplayListComponent />
      </S.Section>

      <AddReplayPopupComponent isOpen={isAddPopupOpen} onClose={() => setIsAddPopupOpen(false)} />
    </S.Page>
  );
}
