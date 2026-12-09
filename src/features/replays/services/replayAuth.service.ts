import type { AuthenticateStatusType, InterfaceReplay } from "../types/replay.type.js";
import { OPEN_ORBIT_CONSTANT } from "../constants/openorbit.constant.js";
import { pairKeyService } from "@/shared/services/pairKey.service.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";

export class ReplayAuthService {
  private readonly replayService: InterfaceReplay;
  private readonly onStatusChange?: () => void;

  private _authenticateStatus: AuthenticateStatusType = "authenticating";

  constructor(replay: InterfaceReplay, onStatusChange?: () => void) {
    this.replayService = replay;
    this.onStatusChange = onStatusChange;
  }

  public get authenticateStatus(): AuthenticateStatusType {
    return this._authenticateStatus;
  }

  private setStatus(status: AuthenticateStatusType): void {
    if (this._authenticateStatus === status) return;

    this._authenticateStatus = status;
    this.onStatusChange?.();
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
