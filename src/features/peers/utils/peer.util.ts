import { i18n } from "@/app/i18n";

const PUBLIC_KEY_PREVIEW_LENGTH = 24;

export function formatPublicKeyPreview(publicKey: string | undefined): string {
  if (publicKey === undefined) return i18n.t("PEERS.PUBLIC_KEY_UNAVAILABLE", { ns: "peers" });
  if (publicKey.length <= PUBLIC_KEY_PREVIEW_LENGTH) return publicKey;

  return `${publicKey.slice(0, PUBLIC_KEY_PREVIEW_LENGTH)}...`;
}

export function formatConnectedAt(connectedAt: string): string {
  const date = new Date(connectedAt);

  if (Number.isNaN(date.getTime())) return connectedAt;

  return new Intl.DateTimeFormat(i18n.language, {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(date);
}
