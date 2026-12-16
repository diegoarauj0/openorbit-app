import { pairKeyService } from "@/shared/services/pairKey.service.js";
import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";
import { LoggerService } from "@/shared/services/logger.service.js";
import type * as types from "./replay.type.js";

export class ReplayAuth {
  private readonly logger = new LoggerService("ReplayAuth");
  private readonly replayService: types.InterfaceReplay;

  private readonly authenticateStatusListeners = new Set<types.CallbackType>();
  private readonly unsubscribeConnection: types.CallbackType;

  private authenticateStatusState: types.AuthenticateStatusType = "authenticating";

  constructor(replay: types.InterfaceReplay) {
    this.replayService = replay;

    this.unsubscribeConnection = replay.onChangeConnectionStatus(() => {
      if (replay.connectionStatus !== "connected" && this.authenticateStatusState === "authenticated") {
        this.logger.warn("Conexão perdida durante autenticação ativa; status será redefinido.");
        this.setStatus("unauthenticated");
      }
    });
  }

  public get authenticateStatus(): types.AuthenticateStatusType {
    return this.authenticateStatusState;
  }

  public onChangeAuthenticateStatus(callback: types.CallbackType): types.CallbackType {
    this.authenticateStatusListeners.add(callback);
    return () => this.authenticateStatusListeners.delete(callback);
  }

  public async authenticate({ publicKey, privateKey }: { publicKey: string; privateKey: string }): Promise<void> {
    this.setStatus("authenticating");
    this.logger.debug("Iniciando autenticação no replay.");

    try {
      const { data, enc } = await this.replayService.request<{ data: string; enc: string }, { publicKey: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_START, payload: { publicKey } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_CHALLENGE,
        timeout: OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
      });
      this.logger.verbose("Desafio de autenticação recebido.");

      const decrypted = await pairKeyService.decryptBytes(fromHex(privateKey), fromHex(data), fromHex(enc));
      const decryptedInHex = toHex(decrypted);

      const { accepted } = await this.replayService.request<{ accepted: boolean }, { decrypted: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_VERIFY, payload: { decrypted: decryptedInHex } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_VERIFY_RESULT,
        timeout: OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
      });

      const stillConnected = this.replayService.connectionStatus === "connected";
      const nextStatus = accepted && stillConnected ? "authenticated" : "unauthenticated";
      this.setStatus(nextStatus);

      if (nextStatus === "authenticated") {
        this.logger.success("Autenticação no replay concluída.");
      } else {
        this.logger.warn("Autenticação no replay não foi aceita.", { accepted, stillConnected });
      }
    } catch (err) {
      this.logger.error("Falha ao autenticar no replay.", err);
      this.setStatus("unauthenticated");
    }
  }

  public logout(): void {
    if (this.replayService.connectionStatus === "connected") {
      this.logger.debug("Enviando logout para o replay.");
      this.replayService.send({ event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_LOGOUT }).catch((err) => this.logger.warn("Falha ao enviar logout para o replay.", err));
    }

    this.setStatus("unauthenticated");
  }

  public reset(): void {
    this.logger.debug("Resetando estado de autenticação do replay.");
    this.setStatus("unauthenticated");
  }

  public dispose(): void {
    this.unsubscribeConnection();
    this.authenticateStatusListeners.clear();
  }

  private setStatus(status: types.AuthenticateStatusType): void {
    if (this.authenticateStatusState === status) return;

    this.authenticateStatusState = status;
    this.logger.verbose("Status de autenticação alterado.", { status });
    [...this.authenticateStatusListeners].forEach((callback) => callback());
  }
}
