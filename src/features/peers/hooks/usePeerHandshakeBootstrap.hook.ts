import { peerHandshakeBootstrap } from "../bootstrap/peerHandshake.bootstrap";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function usePeerHandshakeBootstrap(): void {
  const { t } = useTranslation("peers");

  useEffect(() => {
    return peerHandshakeBootstrap(t);
  }, [t]);
}
