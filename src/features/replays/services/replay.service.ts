import { replayManager, type ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { replayStorageService } from "./replayStorage.service";
import { LoggerService } from "@/shared/services/logger.service";

class ReplayService {
  private readonly logger = new LoggerService("ReplayService");

  public add(props: { name: string; url: string }): ReplayEntry {
    const id = crypto.randomUUID();
    const replay = replayManager.create({ id, name: props.name, url: props.url });

    try {
      replayStorageService.add(id, props.name, props.url);
    } catch (error) {
      try {
        replayManager.delete(id);
      } catch (rollbackError) {
        this.logger.error("Falha ao fazer rollback do replay após erro de storage.", { id, error: rollbackError });
      }

      throw error;
    }

    return replay;
  }

  public remove(id: string): boolean {
    replayStorageService.remove(id);
    return replayManager.delete(id);
  }

  public clear(): void {
    replayManager.destroy();
    replayStorageService.clear();
  }
}

export const replayService = new ReplayService();
