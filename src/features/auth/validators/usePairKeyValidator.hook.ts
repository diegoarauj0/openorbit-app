import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import { z } from "zod";

export function usePairKeyValidator() {
  const { t } = useTranslation("auth");

  return useMemo(
    () =>
      z
        .string()
        .trim()
        .min(1, t("VALIDATION.PAIR_KEY_REQUIRED"))
        .transform((value) => value.split(":"))
        .refine((parts) => parts.length === 2 && parts.every(Boolean), t("VALIDATION.PAIR_KEY_INVALID_FORMAT"))
        .transform(([publicKeyHex, privateKeyHex]) => ({
          publicKeyHex,
          privateKeyHex,
        })),
    [t],
  );
}
