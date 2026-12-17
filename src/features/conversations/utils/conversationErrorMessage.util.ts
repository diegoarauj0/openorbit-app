import { ConfigurationError, NotFoundError, OpenOrbitError, ValidationError } from "@/shared/errors";
import {
  ReplayClosedError,
  ReplayDisconnectedError,
  ReplayError,
  ReplayTimeoutError,
} from "@/shared/lib/openorbit-client/errors";

export function getSendConversationErrorMessage(error: unknown): string {
  if (error instanceof ValidationError) {
    if (error.message === "content must not be empty") {
      return "A mensagem não pode ser vazia.";
    }

    return error.message || "Não foi possível enviar a mensagem.";
  }

  if (error instanceof ConfigurationError) {
    if (/symmetric key is missing|signature key is missing|new handshake/i.test(error.message)) {
      return "Handshake incompleto ou inválido. Faça um novo handshake com este contato.";
    }

    return "Configuração local inválida para envio de mensagens.";
  }

  if (error instanceof ReplayTimeoutError) {
    return "Tempo limite ao enviar a mensagem. Tente novamente.";
  }

  if (
    error instanceof ReplayClosedError ||
    error instanceof ReplayDisconnectedError ||
    error instanceof NotFoundError
  ) {
    return "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão.";
  }

  if (error instanceof AggregateError) {
    return "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão.";
  }

  if (error instanceof ReplayError || error instanceof OpenOrbitError) {
    return error.message || "Não foi possível enviar a mensagem.";
  }

  if (error instanceof Error) {
    return error.message || "Não foi possível enviar a mensagem.";
  }

  return "Não foi possível enviar a mensagem.";
}

export function getRetrySendErrorMessage(error: unknown): string {
  if (error instanceof ValidationError) {
    if (error.message === "Only failed messages can be retried.") {
      return "Apenas mensagens com falha podem ser reenviadas.";
    }

    return error.message || "Não foi possível reenviar a mensagem.";
  }

  if (error instanceof ConfigurationError) {
    if (/symmetric key is missing|signature key is missing|new handshake/i.test(error.message)) {
      return "Handshake incompleto ou inválido. Faça um novo handshake com este contato.";
    }

    return "Configuração local inválida para reenviar a mensagem.";
  }

  if (error instanceof ReplayTimeoutError) {
    return "Tempo limite ao enviar a mensagem. Tente novamente.";
  }

  if (
    error instanceof ReplayClosedError ||
    error instanceof ReplayDisconnectedError ||
    error instanceof NotFoundError
  ) {
    return "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão.";
  }

  if (error instanceof AggregateError) {
    return "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão.";
  }

  if (error instanceof ReplayError || error instanceof OpenOrbitError) {
    return error.message || "Não foi possível reenviar a mensagem.";
  }

  if (error instanceof Error) {
    return error.message || "Não foi possível reenviar a mensagem.";
  }

  return "Não foi possível reenviar a mensagem.";
}
