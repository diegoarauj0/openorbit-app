import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.styles";
import { Input } from "@/shared/styles/inputs.styles";
import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import * as S from "./keySetup.style";
import { useState, type FormEvent } from "react";

export function KeySetupPage() {
  const { generateRandomPairKey, importPairKey } = usePeerPairKeyContext();
  const [isImportPopupOpen, setIsImportPopupOpen] = useState<boolean>(false);
  const [pairKeyInput, setPairKeyInput] = useState("");

  function handleImportSubmit(event: FormEvent<HTMLFormElement>) {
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
      <S.Logo src="/icon.svg" alt="OpenOrbit" />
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
