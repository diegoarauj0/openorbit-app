const PUBLIC_KEY_PREVIEW_LENGTH = 24;

const CONNECTED_AT_FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "medium",
});

export function formatPublicKeyPreview(publicKey: string | undefined): string {
  if (publicKey === undefined) return "Chave pública indisponível";
  if (publicKey.length <= PUBLIC_KEY_PREVIEW_LENGTH) return publicKey;

  return `${publicKey.slice(0, PUBLIC_KEY_PREVIEW_LENGTH)}...`;
}

export function formatConnectedAt(connectedAt: string): string {
  const date = new Date(connectedAt);

  if (Number.isNaN(date.getTime())) return connectedAt;

  return CONNECTED_AT_FORMATTER.format(date);
}
