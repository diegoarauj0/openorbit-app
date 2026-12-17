import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { i18n } from "@/app/i18n";

export function getPeerDisplayName(peer: InterfaceStoredPeer): string {
  const name = peer.name?.trim();
  if (name) return name;
  return `Peer ${peer.id.slice(0, 8)}`;
}

export function getPeerInitials(peer: InterfaceStoredPeer): string {
  const name = peer.name?.trim();
  const source = name && name.length > 0 ? name : peer.id;
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }

  const compact = source.replace(/\s+/g, "");
  return compact.slice(0, 2).toUpperCase();
}

export function formatMessageTime(receivedAt: string): string {
  const date = new Date(receivedAt);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(i18n.language, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
