import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.style";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import { useCallback, useState, type SubmitEvent } from "react";
import { Input } from "@/shared/styles/inputs.style";
import * as S from "./keySetup.page.style";

export function KeySetupPage() {
  const { generateRandomPairKey, importPairKey } = usePeerPairKeyContext();

  const [isImportPopupOpen, setIsImportPopupOpen] = useState<boolean>(false);
  const [pairKeyInput, setPairKeyInput] = useState("");

  const handleImportSubmit = useCallback(
    (event: SubmitEvent) => {
      event.preventDefault();

      const pairKey = pairKeyInput.trim();
      if (pairKey === "") return;

      importPairKey(pairKey);
      setPairKeyInput("");
      setIsImportPopupOpen(false);
    },
    [importPairKey, pairKeyInput],
  );

  const handleClosePopup = useCallback(() => {
    setPairKeyInput("");
    setIsImportPopupOpen(false);
  }, []);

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
