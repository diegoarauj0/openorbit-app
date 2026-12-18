import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.style";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import { useAddReplay } from "../../hooks/useAddReplay.hook";
import * as S from "./addReplayPopup.component.style";
import { Input } from "@/shared/styles/inputs.style";

interface InterfaceAddReplayPopupProps {
  onClose: () => void;
  isOpen: boolean;
}

export function AddReplayPopupComponent({ isOpen, onClose }: InterfaceAddReplayPopupProps) {
  const { t, errors, register, handleClose, handleAddReplaySubmit } = useAddReplay({ isOpen, onClose });

  return (
    <PopupComponent isOpen={isOpen} onClose={handleClose}>
      <S.Form onSubmit={handleAddReplaySubmit} noValidate>
        <S.FormHeader>
          <S.FormTitle>{t("ADD_POPUP.TITLE")}</S.FormTitle>
          <S.FormDescription>{t("ADD_POPUP.DESCRIPTION")}</S.FormDescription>
        </S.FormHeader>

        <S.Field>
          <S.Label htmlFor="replay-name">{t("ADD_POPUP.NAME_LABEL")}</S.Label>
          <Input
            id="replay-name"
            type="text"
            placeholder={t("ADD_POPUP.NAME_PLACEHOLDER")}
            autoFocus
            aria-invalid={errors.name !== undefined}
            {...register("name")}
          />
          {errors.name && <S.ErrorText role="alert">{errors.name.message}</S.ErrorText>}
        </S.Field>

        <S.Field>
          <S.Label htmlFor="replay-url">{t("ADD_POPUP.URL_LABEL")}</S.Label>
          <Input
            id="replay-url"
            type="text"
            placeholder={t("ADD_POPUP.URL_PLACEHOLDER")}
            aria-invalid={errors.url !== undefined}
            {...register("url")}
          />
          {errors.url && <S.ErrorText role="alert">{errors.url.message}</S.ErrorText>}
        </S.Field>

        <S.Actions>
          <PrimaryButton type="submit">{t("ADD_POPUP.SUBMIT")}</PrimaryButton>
          <SecondaryButton type="button" onClick={handleClose}>
            {t("ADD_POPUP.CANCEL")}
          </SecondaryButton>
        </S.Actions>
      </S.Form>
    </PopupComponent>
  );
}
