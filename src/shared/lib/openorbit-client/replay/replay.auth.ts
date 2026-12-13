import { pairKeyService } from "@/shared/services/pairKey.service.js";
import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";
import type * as types from "./replay.type.js";

export class ReplayAuth {
  private readonly replayService: types.InterfaceReplay;

  private readonly authenticateStatusListeners = new Set<types.CallbackType>();
  private readonly unsubscribeConnection: types.CallbackType;

  private authenticateStatusState: types.AuthenticateStatusType = "authenticating";

  constructor(replay: types.InterfaceReplay) {
    this.replayService = replay;

    this.unsubscribeConnection = replay.onChangeConnectionStatus(() => {
      if (replay.connectionStatus !== "connected" && this.authenticateStatusState === "authenticated") {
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

    try {
      const { data, enc } = await this.replayService.request<{ data: string; enc: string }, { publicKey: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_START, payload: { publicKey } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_CHALLENGE,
        timeout: OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
      });

      const decrypted = await pairKeyService.decryptBytes(fromHex(privateKey), fromHex(data), fromHex(enc));
      const decryptedInHex = toHex(decrypted);

      const { accepted } = await this.replayService.request<{ accepted: boolean }, { decrypted: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_VERIFY, payload: { decrypted: decryptedInHex } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_VERIFY_RESULT,
        timeout: OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
      });

      const stillConnected = this.replayService.connectionStatus === "connected";
      this.setStatus(accepted && stillConnected ? "authenticated" : "unauthenticated");
    } catch (err) {
      console.error(err);
      this.setStatus("unauthenticated");
    }
  }

  public logout(): void {
    if (this.replayService.connectionStatus === "connected") {
      this.replayService.send({ event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTH_LOGOUT }).catch((err) => console.warn(err));
    }

    this.setStatus("unauthenticated");
  }

  public reset(): void {
    this.setStatus("unauthenticated");
  }

  public dispose(): void {
    this.unsubscribeConnection();
    this.authenticateStatusListeners.clear();
  }

  private setStatus(status: types.AuthenticateStatusType): void {
    if (this.authenticateStatusState === status) return;

    this.authenticateStatusState = status;
    [...this.authenticateStatusListeners].forEach((callback) => callback());
  }
}
