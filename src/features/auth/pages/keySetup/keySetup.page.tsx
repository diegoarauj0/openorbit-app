import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.styled";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import { Input } from "@/shared/styles/inputs.styled";
import { useState, type SubmitEvent } from "react";
import { Navigate } from "react-router";
import * as S from "./keySetup.page.styled";

export function KeySetupPage() {
  const { generateRandomPairKey, importPairKey, peerPairKey } = usePeerPairKeyContext();
  const [isImportPopupOpen, setIsImportPopupOpen] = useState<boolean>(false);
  const [pairKeyInput, setPairKeyInput] = useState("");

  if (peerPairKey !== null) {
    return <Navigate to="/conversations" replace />;
  }

  function handleImportSubmit(event: SubmitEvent) {
    event.preventDefault();

    const pairKey = pairKeyInput.trim();
    if (pairKey === "") return;

    importPairKey(pairKey);
    setPairKeyInput("");
    setIsImportPopupOpen(false);
  }

  function handleClosePopup() {
    setPairKeyInput("");
    setIsImportPopupOpen(false);
  }

  return (
    <S.Page>
      <S.Logo src="/icons/icon.svg" alt="OpenOrbit" />
      <S.Title>OpenOrbit</S.Title>

      <PopupComponent isOpen={isImportPopupOpen} onClose={handleClosePopup}>
        <S.Form onSubmit={handleImportSubmit}>
          <S.FormTitle>Importar chaves</S.FormTitle>

          <Input
            type="text"
            value={pairKeyInput}
            onChange={(event) => setPairKeyInput(event.target.value)}
            placeholder="PUBLIC_KEY:PRIVATE_KEY"
            aria-label="Par de chaves"
            autoFocus
            required
          />

          <PrimaryButton type="submit">Importar</PrimaryButton>
        </S.Form>
      </PopupComponent>

      <S.Actions>
        <PrimaryButton type="button" onClick={generateRandomPairKey}>
          Gerar par de chaves
        </PrimaryButton>
        <SecondaryButton type="button" onClick={() => setIsImportPopupOpen(true)}>
          Importar chaves
        </SecondaryButton>
      </S.Actions>
    </S.Page>
  );
}
