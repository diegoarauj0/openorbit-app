import { z } from "zod";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export interface AddReplayFormType {
  name: string;
  url: string;
}

export function useAddReplayValidator() {
  const { t } = useTranslation("replays");

  return useMemo(
    () =>
      z.object({
        name: z
          .string()
          .trim()
          .min(1, t("VALIDATION.NAME_REQUIRED"))
          .max(64, t("VALIDATION.NAME_MAX")),
        url: z
          .string()
          .trim()
          .min(1, t("VALIDATION.URL_REQUIRED"))
          .refine((value) => {
            try {
              const protocol = new URL(value).protocol;
              return protocol === "ws:" || protocol === "wss:";
            } catch {
              return false;
            }
          }, t("VALIDATION.URL_INVALID")),
      }),
    [t],
  );
}
