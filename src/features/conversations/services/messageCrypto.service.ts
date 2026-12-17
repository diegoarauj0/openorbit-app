import { fromHex, isHex, toHex } from "@/shared/utils/bytes.util";
import { MESSAGE_CRYPTO_CONSTANT } from "@/features/conversations/constants/messageCrypto.constant";
import { ValidationError } from "@/shared/errors";

class MessageCryptoService {
  public async encryptContent(content: string, symmetricKeyHex: string): Promise<string> {
    const cryptoKey = await this.importKey(symmetricKeyHex);
    const iv = crypto.getRandomValues(new Uint8Array(MESSAGE_CRYPTO_CONSTANT.AES_GCM_IV_LENGTH_BYTES));
    const encodedContent = new TextEncoder().encode(content);
    const encryptedContent = await crypto.subtle.encrypt(
      {
        name: MESSAGE_CRYPTO_CONSTANT.AES_GCM_ALGORITHM,
        iv,
      },
      cryptoKey,
      encodedContent,
    );

    return `${MESSAGE_CRYPTO_CONSTANT.ENCRYPTED_CONTENT_PREFIX}:${toHex(iv)}:${toHex(new Uint8Array(encryptedContent))}`;
  }

  public async decryptContent(encryptedContent: string, symmetricKeyHex: string): Promise<string> {
    const parts = encryptedContent.split(":");

    if (parts.length !== 3) {
      throw new ValidationError("Encrypted content has an invalid format.");
    }

    const [prefix, ivHex, cipherHex] = parts;

    if (prefix !== MESSAGE_CRYPTO_CONSTANT.ENCRYPTED_CONTENT_PREFIX) {
      throw new ValidationError("Encrypted content version is not supported.");
    }

    if (!isHex(ivHex) || !isHex(cipherHex)) {
      throw new ValidationError("Encrypted content is not a valid hexadecimal payload.");
    }

    const iv = fromHex(ivHex);
    const cipherBytes = fromHex(cipherHex);

    if (iv.length !== MESSAGE_CRYPTO_CONSTANT.AES_GCM_IV_LENGTH_BYTES) {
      throw new ValidationError("Encrypted content IV has an invalid length.");
    }

    const cryptoKey = await this.importKey(symmetricKeyHex);
    const decryptedContent = await crypto.subtle.decrypt(
      {
        name: MESSAGE_CRYPTO_CONSTANT.AES_GCM_ALGORITHM,
        iv,
      },
      cryptoKey,
      cipherBytes,
    );

    return new TextDecoder().decode(decryptedContent);
  }

  private async importKey(symmetricKeyHex: string): Promise<CryptoKey> {
    const normalizedSymmetricKeyHex = symmetricKeyHex.trim();

    if (!isHex(normalizedSymmetricKeyHex) || normalizedSymmetricKeyHex.length !== MESSAGE_CRYPTO_CONSTANT.SYMMETRIC_KEY_HEX_LENGTH) {
      throw new ValidationError("Symmetric key must be a 32-byte hexadecimal string.");
    }

    const keyBytes = fromHex(normalizedSymmetricKeyHex);

    return crypto.subtle.importKey("raw", keyBytes, { name: MESSAGE_CRYPTO_CONSTANT.AES_GCM_ALGORITHM }, false, [
      "encrypt",
      "decrypt",
    ]);
  }
}

export const messageCryptoService = new MessageCryptoService();
