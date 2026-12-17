import { useEffect } from "react";
import { peerStorageService } from "../services/peerStorage.service";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("usePeerStorageBootstrap");

export function usePeerStorageBootstrap(): void {
  useEffect(() => {
    void peerStorageService.initialize().catch((error) => {
      logger.error("Falha ao inicializar storage de peers.", error);
    });
  }, []);
}
