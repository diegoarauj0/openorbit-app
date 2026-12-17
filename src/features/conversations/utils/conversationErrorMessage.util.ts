import { ConfigurationError, NotFoundError, OpenOrbitError, ValidationError } from "@/shared/errors";
import {
  ReplayClosedError,
  ReplayDisconnectedError,
  ReplayError,
  ReplayTimeoutError,
} from "@/shared/lib/openorbit-client/errors";
import { i18n } from "@/app/i18n";

function t(key: string): string {
  return i18n.t(key, { ns: "conversations" });
}

export function getSendConversationErrorMessage(error: unknown): string {
  if (error instanceof ValidationError) {
    if (error.message === "content must not be empty") {
      return t("ERROR.MESSAGE_EMPTY");
    }

    return error.message || t("ERROR.SEND_GENERIC");
  }

  if (error instanceof ConfigurationError) {
    if (/symmetric key is missing|signature key is missing|new handshake/i.test(error.message)) {
      return t("ERROR.INVALID_HANDSHAKE");
    }

    return t("ERROR.INVALID_LOCAL_CONFIG_SEND");
  }

  if (error instanceof ReplayTimeoutError) {
    return t("ERROR.TIMEOUT");
  }

  if (
    error instanceof ReplayClosedError ||
    error instanceof ReplayDisconnectedError ||
    error instanceof NotFoundError
  ) {
    return t("ERROR.NO_REPLAY");
  }

  if (error instanceof AggregateError) {
    return t("ERROR.NO_REPLAY");
  }

  if (error instanceof ReplayError || error instanceof OpenOrbitError) {
    return error.message || t("ERROR.SEND_GENERIC");
  }

  if (error instanceof Error) {
    return error.message || t("ERROR.SEND_GENERIC");
  }

  return t("ERROR.SEND_GENERIC");
}

export function getRetrySendErrorMessage(error: unknown): string {
  if (error instanceof ValidationError) {
    if (error.message === "Only failed messages can be retried.") {
      return t("ERROR.RETRY_ONLY_FAILED");
    }

    return error.message || t("ERROR.RETRY_GENERIC");
  }

  if (error instanceof ConfigurationError) {
    if (/symmetric key is missing|signature key is missing|new handshake/i.test(error.message)) {
      return t("ERROR.INVALID_HANDSHAKE");
    }

    return t("ERROR.INVALID_LOCAL_CONFIG_RETRY");
  }

  if (error instanceof ReplayTimeoutError) {
    return t("ERROR.TIMEOUT");
  }

  if (
    error instanceof ReplayClosedError ||
    error instanceof ReplayDisconnectedError ||
    error instanceof NotFoundError
  ) {
    return t("ERROR.NO_REPLAY");
  }

  if (error instanceof AggregateError) {
    return t("ERROR.NO_REPLAY");
  }

  if (error instanceof ReplayError || error instanceof OpenOrbitError) {
    return error.message || t("ERROR.RETRY_GENERIC");
  }

  if (error instanceof Error) {
    return error.message || t("ERROR.RETRY_GENERIC");
  }

  return t("ERROR.RETRY_GENERIC");
}
