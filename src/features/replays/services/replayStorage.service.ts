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

    localStorage.setItem(
      REPLAYS_STORAGE_KEY,
      JSON.stringify([...replays, { id: normalizedId, url: normalizedUrl }]),
    );
  }

  public remove(replayId: string): void {
    if (replayId.trim().length === 0) {
      throw new Error("Replay id must not be empty.");
    }

    const replays = this.getAll();
    localStorage.setItem(
      REPLAYS_STORAGE_KEY,
      JSON.stringify(replays.filter(({ id }) => id !== replayId)),
    );
  }

  public getAll(): InterfaceReplayStorageItem[] {
    const storedValue = localStorage.getItem(REPLAYS_STORAGE_KEY);
    if (storedValue === null) return [];

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch {
      throw new Error("Stored replays data is not valid JSON.");
    }

    if (!Array.isArray(parsedValue)) {
      throw new Error("Stored replays data must be an array.");
    }

    return parsedValue.map((item) => this.parseReplayStorageItem(item));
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
