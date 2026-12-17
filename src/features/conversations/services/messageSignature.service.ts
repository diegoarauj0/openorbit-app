import { fromHex, isHex, toHex } from "@/shared/utils/bytes.util";
import { ValidationError } from "@/shared/errors";

class MessageSignatureService {
  public async sign(hash: string, privateKeyHex: string): Promise<string> {
    const privateKey = await this.importPrivateKey(privateKeyHex);
    const data = new TextEncoder().encode(hash);
    const signature = await crypto.subtle.sign({ name: "Ed25519" }, privateKey, data);

    return toHex(new Uint8Array(signature));
  }

  public async verify(hash: string, signatureHex: string, publicKeyHex: string): Promise<boolean> {
    if (!isHex(signatureHex) || signatureHex.trim().length === 0) {
      return false;
    }

    try {
      const publicKey = await this.importPublicKey(publicKeyHex);
      const signature = fromHex(signatureHex);
      const data = new TextEncoder().encode(hash);

      return await crypto.subtle.verify({ name: "Ed25519" }, publicKey, signature, data);
    } catch {
      return false;
    }
  }

  private async importPrivateKey(privateKeyHex: string): Promise<CryptoKey> {
    const normalizedPrivateKeyHex = privateKeyHex.trim();

    if (!isHex(normalizedPrivateKeyHex) || normalizedPrivateKeyHex.length === 0) {
      throw new ValidationError("Signature private key must be a hexadecimal string.");
    }

    return crypto.subtle.importKey("pkcs8", fromHex(normalizedPrivateKeyHex), { name: "Ed25519" }, false, ["sign"]);
  }

  private async importPublicKey(publicKeyHex: string): Promise<CryptoKey> {
    const normalizedPublicKeyHex = publicKeyHex.trim();

    if (!isHex(normalizedPublicKeyHex) || normalizedPublicKeyHex.length === 0) {
      throw new ValidationError("Signature public key must be a hexadecimal string.");
    }

    return crypto.subtle.importKey("raw", fromHex(normalizedPublicKeyHex), { name: "Ed25519" }, false, ["verify"]);
  }
}

export const messageSignatureService = new MessageSignatureService();
