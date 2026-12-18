import { useAddReplayValidator, type AddReplayFormType } from "../validators/useAddReplayValidator.hook";
import { notificationService } from "@/shared/services/notification.service";
import { replayServerService } from "../services/replayServer.service";
import * as protocolVersion from "../utils/protocolVersion.util";
import { LoggerService } from "@/shared/services/logger.service";
import { REPLAY_CONSTANT } from "../constants/replay.constant";
import { replayService } from "../services/replay.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useReplays } from "./useReplays.hook";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

const logger = new LoggerService("AddReplayPopup");

interface InterfaceUseAddReplayProps {
  onClose: () => void;
  isOpen: boolean;
}

export function useAddReplay({ isOpen, onClose }: InterfaceUseAddReplayProps) {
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
      const serverInfo = await replayServerService.getServerInfo(values.url).catch(() => null);

      if (serverInfo && typeof serverInfo.protocol_version === "string" && serverInfo.protocol_version.trim()) {
        const compatibility = protocolVersion.compareProtocolVersion(
          REPLAY_CONSTANT.PROTOCOL_VERSION,
          serverInfo.protocol_version,
        );

        if (compatibility.status === "major-diff") {
          const messageKey =
            compatibility.direction === "server-ahead"
              ? "COMPATIBILITY.MAJOR_INCOMPATIBLE_SERVER_AHEAD"
              : "COMPATIBILITY.MAJOR_INCOMPATIBLE_APP_AHEAD";

          notificationService.error(
            t(messageKey, {
              name: values.name,
              appVersion: compatibility.appVersion,
              serverVersion: compatibility.serverVersion,
            }),
          );

          return;
        }

        const createdReplay = replayService.add({ name: values.name, url: values.url });

        if (compatibility.status === "minor-diff") {
          const key = protocolVersion.buildProtocolCompatibilityKey(createdReplay.id, compatibility);

          protocolVersion.shouldNotifyProtocolCompatibility(key);

          const messageKey =
            compatibility.direction === "server-ahead"
              ? "COMPATIBILITY.MINOR_SERVER_AHEAD"
              : "COMPATIBILITY.MINOR_APP_AHEAD";

          notificationService.warning(
            t(messageKey, {
              name: values.name,
              appVersion: compatibility.appVersion,
              serverVersion: compatibility.serverVersion,
            }),
          );
        } else {
          notificationService.success(t("ADD_POPUP.ADD_SUCCESS", { name: values.name }));
        }

        handleClose();
        return;
      }

      replayService.add({ name: values.name, url: values.url });
      notificationService.success(t("ADD_POPUP.ADD_SUCCESS", { name: values.name }));
      handleClose();
    } catch (error) {
      notificationService.error(t("ADD_POPUP.ADD_ERROR", { name: values.name }));
      logger.error("Falha ao adicionar replay.", { name: values.name, error });
    }
  });

  return { t, errors, register, handleClose, handleAddReplaySubmit };
}
