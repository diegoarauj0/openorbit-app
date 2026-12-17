import { useAddReplayValidator, type AddReplayFormType } from "../../validators/useAddReplayValidator.hook";
import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.style";
import { useReplays } from "../../hooks/useReplays.hook";
import { replayService } from "../../services/replay.service";
import { notificationService } from "@/shared/services/notification.service";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import { LoggerService } from "@/shared/services/logger.service";
import * as S from "./addReplayPopup.component.style";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/shared/styles/inputs.style";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

const logger = new LoggerService("AddReplayPopup");

interface InterfaceAddReplayPopupProps {
  onClose: () => void;
  isOpen: boolean;
}

export function AddReplayPopupComponent({ isOpen, onClose }: InterfaceAddReplayPopupProps) {
  const replays = useReplays();
  const { t } = useTranslation("replays");
  const addReplayValidator = useAddReplayValidator();

  const form = useForm<AddReplayFormType>({
    resolver: zodResolver(addReplayValidator),
  });

  const { reset, handleSubmit, setError, formState, register } = form;
  const { errors } = formState;

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  function handleClose() {
    reset();
    onClose();
  }

  const handleAddReplaySubmit = handleSubmit(async (values) => {
    if (replays.some((replay) => replay.url === values.url)) {
      return setError("url", { message: t("ADD_POPUP.DUPLICATE_URL") });
    }

    try {
      replayService.add({ name: values.name, url: values.url });
      notificationService.success(t("ADD_POPUP.ADD_SUCCESS", { name: values.name }));

      handleClose();
    } catch (error) {
      notificationService.error(t("ADD_POPUP.ADD_ERROR", { name: values.name }));
      logger.error("Falha ao adicionar replay.", { name: values.name, error });
    }
  });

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
