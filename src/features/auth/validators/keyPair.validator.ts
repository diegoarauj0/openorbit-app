import { z } from "zod";

export const pairKeyValidator = z
  .string()
  .trim()
  .min(1, "Pair key must be a non-empty string.")
  .transform((value) => value.split(":"))
  .refine((parts) => parts.length === 2 && parts.every(Boolean), "Invalid pair key format.")
  .transform(([publicKeyHex, privateKeyHex]) => ({
    publicKeyHex,
    privateKeyHex,
  }));
