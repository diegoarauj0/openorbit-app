import { fromHex, toHex } from "@/shared/utils/bytes.util";
import { ValidationError } from "@/shared/errors";

interface InterfacePairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

class PairKeyStorageService {
  public save(name: string, pairKey: InterfacePairKey): void {
    if (name.trim().length === 0) {
      throw new ValidationError("Storage key name must not be empty.");
    }

    if (!(pairKey.publicKey instanceof Uint8Array) || !(pairKey.privateKey instanceof Uint8Array)) {
      throw new ValidationError("Pair key must contain Uint8Array public and private keys.");
    }

    localStorage.setItem(name, `${toHex(pairKey.publicKey)}:${toHex(pairKey.privateKey)}`);
  }

  public get(name: string): InterfacePairKey | null {
    if (name.trim().length === 0) {
      throw new ValidationError("Storage key name must not be empty.");
    }

    const storedPairKey = localStorage.getItem(name);
    if (storedPairKey === null) return null;

    const parts = storedPairKey.split(":");
    if (parts.length !== 2) {
      throw new ValidationError("Stored pair key has an invalid format.");
    }

    const [publicKeyHex, privateKeyHex] = parts;
    if (!publicKeyHex || !privateKeyHex) {
      throw new ValidationError("Stored pair key is missing public or private key data.");
    }

    return {
      publicKey: fromHex(publicKeyHex),
      privateKey: fromHex(privateKeyHex),
    };
  }

  public delete(name: string): void {
    if (name.trim().length === 0) {
      throw new ValidationError("Storage key name must not be empty.");
    }

    localStorage.removeItem(name);
  }
}

export const pairKeyStorageService = new PairKeyStorageService();
