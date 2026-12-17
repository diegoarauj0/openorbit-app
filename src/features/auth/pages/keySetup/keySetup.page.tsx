import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.style";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import { Input } from "@/shared/styles/inputs.style";
import { useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import * as S from "./keySetup.page.style";

export function KeySetupPage() {
  const { generateRandomPairKey, importPairKey } = usePeerPairKeyContext();
  const { t } = useTranslation("auth");

  const [isImportPopupOpen, setIsImportPopupOpen] = useState<boolean>(false);
  const [pairKeyInput, setPairKeyInput] = useState("");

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
          <S.FormTitle>{t("KEY_SETUP.IMPORT_FORM_TITLE")}</S.FormTitle>

          <Input
            type="text"
            value={pairKeyInput}
            onChange={(event) => setPairKeyInput(event.target.value)}
            placeholder={t("KEY_SETUP.KEY_PAIR_PLACEHOLDER")}
            aria-label={t("KEY_SETUP.KEY_PAIR_ARIA_LABEL")}
            autoFocus
            required
          />

          <PrimaryButton type="submit">{t("KEY_SETUP.IMPORT_SUBMIT_BUTTON")}</PrimaryButton>
        </S.Form>
      </PopupComponent>

      <S.Actions>
        <PrimaryButton type="button" onClick={generateRandomPairKey}>
          {t("KEY_SETUP.GENERATE_BUTTON")}
        </PrimaryButton>

        <SecondaryButton type="button" onClick={() => setIsImportPopupOpen(true)}>
          {t("KEY_SETUP.OPEN_IMPORT_BUTTON")}
        </SecondaryButton>
      </S.Actions>
    </S.Page>
  );
}
