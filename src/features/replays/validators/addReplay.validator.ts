import { z } from "zod";

export const addReplayValidator = z.object({
  name: z.string().trim().min(1, "Informe um nome para o replay.").max(64, "O nome deve ter no máximo 64 caracteres."),
  url: z
    .string()
    .trim()
    .min(1, "Informe a URL do replay.")
    .refine((value) => {
      try {
        const protocol = new URL(value).protocol;
        return protocol === "ws:" || protocol === "wss:";
      } catch {
        return false;
      }
    }, "Informe uma URL WebSocket válida (ws:// ou wss://)."),
});

export type AddReplayFormType = z.infer<typeof addReplayValidator>;
