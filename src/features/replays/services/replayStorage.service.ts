import { replayStorageItemValidator } from "../validators/replayStorage.validator";
import { REPLAY_CONSTANT } from "@/features/replays/constants/replay.constant";
import { AlreadyExistsError, ValidationError } from "@/shared/errors";
import { LoggerService } from "@/shared/services/logger.service";
import { z } from "zod";

const replayStorageValidator = z.array(replayStorageItemValidator);

class ReplayStorageService {
  private readonly logger = new LoggerService("ReplayStorageService");

  public add(id: string, name: string, url: string): void {
    const replay = replayStorageItemValidator.parse({ id, url, name });
    const replays = this.getAll();

    if (replays.some((item) => item.id === replay.id)) {
      throw new AlreadyExistsError(`Replay "${replay.id}" already exists in storage.`);
    }

    if (replays.some((item) => item.url === replay.url)) {
      throw new AlreadyExistsError(`Replay "${replay.url}" already exists in storage.`);
    }

    this.save([...replays, replay]);
  }

  public remove(id: string): void {
    const normalizedId = id.trim();

    if (!normalizedId) throw new ValidationError("Replay id must not be empty.");

    const replays = this.getAll();
    const nextReplays = replays.filter((replay) => replay.id !== normalizedId);

    if (nextReplays.length === replays.length) return;

    this.save(nextReplays);
  }

  public clear(): void {
    localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
    this.logger.debug("Replay storage cleared.");
  }

  public getAll(): { id: string; name: string; url: string }[] {
    const storedValue = localStorage.getItem(REPLAY_CONSTANT.STORAGE_KEY);

    if (storedValue === null) return [];

    try {
      const parsedValue: unknown = JSON.parse(storedValue);
      const result = replayStorageValidator.safeParse(parsedValue);

      if (!result.success) {
        this.logger.warn("Invalid replay storage format. Clearing storage.", result.error);

        this.clearStorage();
        return [];
      }

      return result.data;
    } catch (error) {
      this.logger.warn("Failed to parse replay storage. Clearing storage.", error);

      this.clearStorage();
      return [];
    }
  }

  private save(replays: { id: string; url: string; name: string }[]): void {
    localStorage.setItem(REPLAY_CONSTANT.STORAGE_KEY, JSON.stringify(replays));
  }

  private clearStorage(): void {
    localStorage.removeItem(REPLAY_CONSTANT.STORAGE_KEY);
  }
}

export const replayStorageService = new ReplayStorageService();
