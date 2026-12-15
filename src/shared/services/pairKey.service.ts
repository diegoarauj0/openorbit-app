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

  public async encryptBytes(
    recipientPublicKey: Uint8Array,
    data: Uint8Array,
  ): Promise<{ enc: Uint8Array<ArrayBuffer>; ciphertext: Uint8Array<ArrayBuffer> }> {
    const sender = await cipherSuite.createSenderContext({
      recipientPublicKey: await cipherSuite.kem.deserializePublicKey(recipientPublicKey),
    });

    const ciphertext = new Uint8Array(await sender.seal(data)) as Uint8Array<ArrayBuffer>;
    const enc = new Uint8Array(sender.enc) as Uint8Array<ArrayBuffer>;

    return { enc, ciphertext };
  }

  public async decryptBytes(privateKey: Uint8Array, data: Uint8Array, enc: Uint8Array): Promise<Uint8Array> {
    const recipient = await cipherSuite.createRecipientContext({
      recipientKey: await cipherSuite.kem.deserializePrivateKey(privateKey),
      enc,
    });

    return new Uint8Array(await recipient.open(data));
  }
}

export const pairKeyService = new PairKeyService();
