import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { useTranslation } from "react-i18next";
import * as S from "./replaySelect.component.style";

interface InterfaceReplaySelectProps {
  onChange: (replayId: string) => void;
  replays: ReplayEntry[];
  value: string | null;
}

export function ReplaySelectComponent({ replays, value, onChange }: InterfaceReplaySelectProps) {
  const { t } = useTranslation("peers");
  const hasReplays = replays.length > 0;

  return (
    <S.Field>
      <S.Label htmlFor="peers-replay">{t("SELECT.LABEL")}</S.Label>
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
          <S.Option value="">{t("SELECT.EMPTY_OPTION")}</S.Option>
        )}
      </S.Select>
    </S.Field>
  );
}
