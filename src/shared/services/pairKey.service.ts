import { cipherSuite } from "../cipherSuite";

interface InterfacePairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

class PairKeyService {
  public async generateRandomPairKey(): Promise<InterfacePairKey> {
    const { privateKey, publicKey } = await cipherSuite.kem.generateKeyPair();

    return {
      privateKey: new Uint8Array(await cipherSuite.kem.serializePrivateKey(privateKey)),
      publicKey: new Uint8Array(await cipherSuite.kem.serializePublicKey(publicKey)),
    };
  }
}

export const pairKeyService = new PairKeyService()