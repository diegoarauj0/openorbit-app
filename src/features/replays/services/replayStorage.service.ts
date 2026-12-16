import { LoggerService } from "@/shared/services/logger.service";
import { REPLAY_CONSTANT } from "@/features/replays/constants/replay.constant";

interface InterfaceReplayStorageItem {
  id: string;
  url: string;
}

class ReplayStorageService {
  private readonly logger = new LoggerService("ReplayStorageService");
  public add(id: string, url: string): void {
    const normalizedId = id.trim();
    const normalizedUrl = url.trim();

    if (normalizedId.length === 0) {
      throw new Error("Replay id must not be empty.");
    }

    if (normalizedUrl.length === 0) {
      throw new Error("Replay url must not be empty.");
    }

    const replays = this.getAll();
    const replayAlreadyExists = replays.some((replay) => replay.id === normalizedId);

    if (replayAlreadyExists) {
      throw new Error(`Replay "${normalizedId}" already exists in storage.`);
    }

    const replayUrlAlreadyExists = replays.some((replay) => replay.url === normalizedUrl);

    if (replayUrlAlreadyExists) {
      throw new Error(`Replay "${normalizedUrl}" already exists in storage.`);
    }

    localStorage.setItem(REPLAY_CONSTANT.STORAGE_KEY, JSON.stringify([...replays, { id: normalizedId, url: normalizedUrl }]));
  }

  public remove(replayId: string): void {
    if (replayId.trim().length === 0) {
      throw new Error("Replay id must not be empty.");
    }

    const replays = this.getAll();
    const nextReplays = replays.filter(({ id }) => id !== replayId);
    if (nextReplays.length === replays.length) return;

    localStorage.setItem(REPLAY_CONSTANT.STORAGE_KEY, JSON.stringify(nextReplays));
  }

  public clear(): void {
    localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
    this.logger.debug("Storage de replays limpo.");
  }

  public getAll(): InterfaceReplayStorageItem[] {
    const storedValue = localStorage.getItem(REPLAY_CONSTANT.STORAGE_KEY);
    if (storedValue === null) return [];

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch (error) {
      this.logger.warn("JSON inválido no storage de replays. Limpando chave.", error);
      localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
      return [];
    }

    if (!Array.isArray(parsedValue)) {
      this.logger.warn("Formato inválido no storage de replays. Limpando chave.");
      localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
      return [];
    }

    const parsedReplays: InterfaceReplayStorageItem[] = [];

    for (const item of parsedValue) {
      try {
        parsedReplays.push(this.parseReplayStorageItem(item));
      } catch (error) {
        this.logger.warn("Item inválido no storage de replays. Limpando chave.", error);
        localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
        return [];
      }
    }

    return parsedReplays;
  }

  private parseReplayStorageItem(item: unknown): InterfaceReplayStorageItem {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      throw new Error("Stored replay item must be an object.");
    }

    const replayItem = item as Record<string, unknown>;
    if (typeof replayItem.id !== "string" || replayItem.id.trim().length === 0) {
      throw new Error("Stored replay item has an invalid id.");
    }

    if (typeof replayItem.url !== "string" || replayItem.url.trim().length === 0) {
      throw new Error("Stored replay item has an invalid url.");
    }

    return {
      id: replayItem.id,
      url: replayItem.url,
    };
  }
}

export const replayStorageService = new ReplayStorageService();
