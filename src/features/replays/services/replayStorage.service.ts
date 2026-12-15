interface InterfaceReplayStorageItem {
  id: string;
  url: string;
}

const REPLAYS_STORAGE_KEY = "replays";

class ReplayStorageService {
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

    localStorage.setItem(REPLAYS_STORAGE_KEY, JSON.stringify([...replays, { id: normalizedId, url: normalizedUrl }]));
  }

  public remove(replayId: string): void {
    if (replayId.trim().length === 0) {
      throw new Error("Replay id must not be empty.");
    }

    const replays = this.getAll();
    const nextReplays = replays.filter(({ id }) => id !== replayId);
    if (nextReplays.length === replays.length) return;

    localStorage.setItem(REPLAYS_STORAGE_KEY, JSON.stringify(nextReplays));
  }

  public getAll(): InterfaceReplayStorageItem[] {
    const storedValue = localStorage.getItem(REPLAYS_STORAGE_KEY);
    if (storedValue === null) return [];

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch (error) {
      console.warn("[ReplayStorageService] Invalid stored replays JSON. Clearing storage key.", error);
      localStorage.removeItem(REPLAYS_STORAGE_KEY);
      return [];
    }

    if (!Array.isArray(parsedValue)) {
      console.warn("[ReplayStorageService] Invalid stored replays format. Clearing storage key.");
      localStorage.removeItem(REPLAYS_STORAGE_KEY);
      return [];
    }

    const parsedReplays: InterfaceReplayStorageItem[] = [];

    for (const item of parsedValue) {
      try {
        parsedReplays.push(this.parseReplayStorageItem(item));
      } catch (error) {
        console.warn("[ReplayStorageService] Invalid stored replay item. Clearing storage key.", error);
        localStorage.removeItem(REPLAYS_STORAGE_KEY);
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
