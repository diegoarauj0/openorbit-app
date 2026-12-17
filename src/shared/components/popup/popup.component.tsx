import type { MouseEvent, ReactNode } from "react";
import * as S from "./popup.component.style";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface InterfacePopupProps {
  onClose: () => void;
  children: ReactNode;
  isOpen: boolean;
}

export function PopupComponent({ isOpen, onClose, children }: InterfacePopupProps) {
  const { t } = useTranslation("common");

  if (!isOpen) return null;

  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <S.Overlay onClick={handleOverlayClick}>
      <S.Content role="dialog" aria-modal="true">
        <S.CloseButton type="button" onClick={onClose} aria-label={t("ARIA.CLOSE_POPUP")}>
          <X />
        </S.CloseButton>
        {children}
      </S.Content>
    </S.Overlay>
  );
}
