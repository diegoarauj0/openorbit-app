import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import * as S from "./replaySelect.component.style";

interface InterfaceReplaySelectProps {
  onChange: (replayId: string) => void;
  replays: ReplayEntry[];
  value: string | null;
}

export function ReplaySelectComponent({ replays, value, onChange }: InterfaceReplaySelectProps) {
  const hasReplays = replays.length > 0;

  return (
    <S.Field>
      <S.Label htmlFor="peers-replay">Replay de busca</S.Label>
      <S.Select
        id="peers-replay"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        disabled={!hasReplays}
      >
        {hasReplays ? (
          replays.map((replay) => (
            <S.Option key={replay.id} value={replay.id}>
              {replay.name}
            </S.Option>
          ))
        ) : (
          <S.Option value="">Nenhum replay disponível</S.Option>
        )}
      </S.Select>
    </S.Field>
  );
}
