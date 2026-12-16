import { addReplayValidator, type AddReplayFormType } from "../../validators/addReplay.validator";
import { PrimaryButton, SecondaryButton } from "@/shared/styles/buttons.styled";
import { useReplayManagerContext } from "../../contexts/replayManager.context";
import { notificationService } from "@/shared/services/notification.service";
import { PopupComponent } from "@/shared/components/popup/popup.component";
import * as S from "./addReplayPopup.component.styled";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/shared/styles/inputs.styled";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("AddReplayPopup");

interface InterfaceAddReplayPopupProps {
  onClose: () => void;
  isOpen: boolean;
}

export function AddReplayPopupComponent({ isOpen, onClose }: InterfaceAddReplayPopupProps) {
  const { addReplay, hasReplay, replays } = useReplayManagerContext();

  const form = useForm<AddReplayFormType>({
    resolver: zodResolver(addReplayValidator),
  });

  const { reset, handleSubmit, setError, formState, register } = form;
  const { errors } = formState;

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  const handleAddReplaySubmit = handleSubmit(async (values) => {
    if (hasReplay(values.name)) {
      return setError("name", { message: "Ja existe um replay com esse nome." });
    }

    if (replays.some((replay) => replay.url === values.url)) {
      return setError("url", { message: "Ja existe um replay com essa url." });
    }

    try {
      await addReplay({ url: values.url, id: values.name });
      notificationService.success(`Replay "${values.name}" adicionado.`);

      handleClose();
    } catch (error) {
      notificationService.error(`Não foi possível criar o replay "${values.name}".`);
      logger.error("Falha ao adicionar replay.", { id: values.name, error });
    }
  });

  return (
    <PopupComponent isOpen={isOpen} onClose={handleClose}>
      <S.Form onSubmit={handleAddReplaySubmit} noValidate>
        <S.FormHeader>
          <S.FormTitle>Adicionar replay</S.FormTitle>
          <S.FormDescription>Conecte uma nova instância de replay ao aplicativo.</S.FormDescription>
        </S.FormHeader>

        <S.Field>
          <S.Label htmlFor="replay-name">Nome (ID)</S.Label>
          <Input
            id="replay-name"
            type="text"
            placeholder="replay-1"
            autoFocus
            aria-invalid={errors.name !== undefined}
            {...register("name")}
          />
          {errors.name && <S.ErrorText role="alert">{errors.name.message}</S.ErrorText>}
        </S.Field>

        <S.Field>
          <S.Label htmlFor="replay-url">URL</S.Label>
          <Input
            id="replay-url"
            type="text"
            placeholder="wss://replay.openorbit.dev"
            aria-invalid={errors.url !== undefined}
            {...register("url")}
          />
          {errors.url && <S.ErrorText role="alert">{errors.url.message}</S.ErrorText>}
        </S.Field>

        <S.Actions>
          <PrimaryButton type="submit">Adicionar</PrimaryButton>
          <SecondaryButton type="button" onClick={handleClose}>
            Cancelar
          </SecondaryButton>
        </S.Actions>
      </S.Form>
    </PopupComponent>
  );
}
