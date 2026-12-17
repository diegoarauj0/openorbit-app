import { useReplays } from "../../hooks/useReplays.hook";
import { ReplayItemComponent } from "../replayItem/replayItem.component";
import * as S from "./replayList.component.style";

export function ReplayListComponent() {
  const replays = useReplays();

  if (replays.length === 0) {
    return <S.EmptyState>Nenhum replay adicionado. Use o botão acima para conectar uma nova instância.</S.EmptyState>;
  }

  return (
    <S.List>
      {replays.map((replay) => (
        <ReplayItemComponent key={replay.id} replay={replay} />
      ))}
    </S.List>
  );
}
