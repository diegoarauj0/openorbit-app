import { pairKeyService } from "@/shared/services/pairKey.service.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";
import { OPEN_ORBIT_CONSTANT } from "./openorbit.constant.js";
import * as types from "./replay.type.js";

export class ReplayAuth {
  private readonly replayService: types.InterfaceReplay;

  private readonly authenticateStatusListeners = new Set<types.CallbackType>();

  private _authenticateStatus: types.AuthenticateStatusType = "authenticating";

  constructor(replay: types.InterfaceReplay) {
    this.replayService = replay;
  }

  public get authenticateStatus(): types.AuthenticateStatusType {
    return this._authenticateStatus;
  }

  public onChangeAuthenticateStatus(callback: types.CallbackType): types.CallbackType {
    this.authenticateStatusListeners.add(callback);
    return () => this.authenticateStatusListeners.delete(callback);
  }

  private setStatus(status: types.AuthenticateStatusType): void {
    if (this._authenticateStatus === status) return;

    this._authenticateStatus = status;
    this.authenticateStatusListeners.forEach((callback) => callback());
  }

  public async authenticate({ publicKey, privateKey }: { publicKey: string; privateKey: string }): Promise<void> {
    this.setStatus("authenticating");

    try {
      const { data, enc } = await this.replayService.request<{ data: string; enc: string }, { publicKey: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.AUTHENTICATE, payload: { publicKey } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.ON_AUTHENTICATE,
        timeout: 5000,
      });

      const decrypted = await pairKeyService.descriptionBytes(fromHex(privateKey), fromHex(data), fromHex(enc));
      const decryptedInHex = toHex(decrypted);

      const { accepted } = await this.replayService.request<{ accepted: boolean }, { decrypted: string }>({
        send: { event: OPEN_ORBIT_CONSTANT.EVENT_NAME.VERIFY, payload: { decrypted: decryptedInHex } },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.ON_VERIFY,
        timeout: 5000,
      });

      this.setStatus(accepted ? "authenticated" : "unauthenticated");
    } catch (err) {
      console.error(err);
      this.setStatus("unauthenticated");
    }
  }

  public logout(): void {
    this.replayService.send({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.LOGOUT,
    });

    this.setStatus("unauthenticated");
  }
}
