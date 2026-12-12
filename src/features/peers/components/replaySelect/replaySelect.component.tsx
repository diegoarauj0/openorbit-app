import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import * as S from "./replaySelect.component.styled";

interface InterfaceReplaySelectProps {
  onChange: (replayId: string) => void;
  replays: ReplayEntry[];
  value: string | null;
}

export function ReplaySelectComponent({ replays, value, onChange }: InterfaceReplaySelectProps) {
  return (
    <S.Field>
      <S.Label htmlFor="peers-replay">Replay de busca</S.Label>
      <S.Select
        id="peers-replay"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        disabled={replays.length === 0}
      >
        {replays.length === 0 ? (
          <S.Option value="">Nenhum replay disponível</S.Option>
        ) : (
          replays.map((replay) => (
            <S.Option key={replay.id} value={replay.id}>
              {replay.id}
            </S.Option>
          ))
        )}
      </S.Select>
    </S.Field>
  );
}
