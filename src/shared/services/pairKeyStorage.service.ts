import { fromHex, toHex } from "@/shared/utils/bytes.util";

interface InterfacePairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

/**
 * MVP decision: key material is stored locally in plain text (localStorage).
 * This avoids extra setup friction but offers no at-rest protection on compromised devices.
 */
class PairKeyStorageService {
  public save(name: string, pairKey: InterfacePairKey): void {
    if (name.trim().length === 0) {
      throw new Error("Storage key name must not be empty.");
    }

    if (!(pairKey.publicKey instanceof Uint8Array) || !(pairKey.privateKey instanceof Uint8Array)) {
      throw new Error("Pair key must contain Uint8Array public and private keys.");
    }

    localStorage.setItem(name, `${toHex(pairKey.publicKey)}:${toHex(pairKey.privateKey)}`);
  }

  public get(name: string): InterfacePairKey | null {
    if (name.trim().length === 0) {
      throw new Error("Storage key name must not be empty.");
    }

    const storedPairKey = localStorage.getItem(name);
    if (storedPairKey === null) return null;

    const parts = storedPairKey.split(":");
    if (parts.length !== 2) {
      throw new Error("Stored pair key has an invalid format.");
    }

    const [publicKeyHex, privateKeyHex] = parts;
    if (!publicKeyHex || !privateKeyHex) {
      throw new Error("Stored pair key is missing public or private key data.");
    }

    return {
      publicKey: fromHex(publicKeyHex),
      privateKey: fromHex(privateKeyHex),
    };
  }

  public delete(name: string): void {
    if (name.trim().length === 0) {
      throw new Error("Storage key name must not be empty.");
    }

    localStorage.removeItem(name);
  }
}

export const pairKeyStorageService = new PairKeyStorageService();
