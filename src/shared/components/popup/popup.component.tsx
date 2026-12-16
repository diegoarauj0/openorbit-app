import type { MouseEvent, ReactNode } from "react";
import * as S from "./popup.component.styled";
import { X } from "lucide-react";

interface InterfacePopupProps {
  onClose: () => void;
  children: ReactNode;
  isOpen: boolean;
}

export function PopupComponent({ isOpen, onClose, children }: InterfacePopupProps) {
  if (!isOpen) return null;

  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <S.Overlay onClick={handleOverlayClick}>
      <S.Content role="dialog" aria-modal="true">
        <S.CloseButton type="button" onClick={onClose} aria-label="Fechar popup">
          <X />
        </S.CloseButton>
        {children}
      </S.Content>
    </S.Overlay>
  );
}
