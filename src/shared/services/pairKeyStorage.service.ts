import { fromHex, toHex } from "@/shared/utils/bytes.util";

interface InterfacePairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

class PairKeyStorageService {
  public save(name: string, pairKey: InterfacePairKey): void {
    localStorage.setItem(name, `${toHex(pairKey.publicKey)}:${toHex(pairKey.privateKey)}`);
  }

  public get(name: string): InterfacePairKey | null {
    const pairKey = localStorage.getItem(name);
    if (pairKey === null) return null;

    const [publicKey, privateKey] = pairKey.split(":");
    return { publicKey: fromHex(publicKey), privateKey: fromHex(privateKey) };
  }
}

export const pairKeyStorageService = new PairKeyStorageService();
