import { NotificationConfirmationComponent } from "@/shared/components/notificationConfirmation/notificationConfirmation.component";
import { NOTIFICATION_CONSTANT } from "@/shared/constants/notification.constant";
import { toast } from "react-toastify";
import { createElement } from "react";

interface InterfaceNotificationConfirmationOptions {
  onAccept: () => void;
  onReject?: () => void;
  acceptLabel: string;
  rejectLabel: string;
  closeOnAccept?: boolean;
}

class NotificationService {
  public readonly CLOSE_IN_MS: number = NOTIFICATION_CONSTANT.CLOSE_IN_MS;

  public success(content: string, id?: string): string {
    if (id !== undefined && toast.isActive(id)) {
      toast.update(id, {
        type: "success",
        isLoading: false,
        render: content,
        autoClose: this.CLOSE_IN_MS,
        closeOnClick: true,
      });
      return id;
    }

    return toast.success(content, { autoClose: this.CLOSE_IN_MS, toastId: id, closeOnClick: true }) as string;
  }

  public error(content: string, id?: string): string {
    if (id !== undefined && toast.isActive(id)) {
      toast.update(id, {
        type: "error",
        isLoading: false,
        render: content,
        autoClose: this.CLOSE_IN_MS,
        closeOnClick: true,
      });
      return id;
    }

    return toast.error(content, { autoClose: this.CLOSE_IN_MS, toastId: id, closeOnClick: true }) as string;
  }

  public warning(content: string, id?: string): string {
    if (id !== undefined && toast.isActive(id)) {
      toast.update(id, {
        type: "warning",
        isLoading: false,
        render: content,
        autoClose: this.CLOSE_IN_MS,
        closeOnClick: true,
      });
      return id;
    }

    return toast.warning(content, { autoClose: this.CLOSE_IN_MS, toastId: id, closeOnClick: true }) as string;
  }

  public loading(content: string, id?: string): string {
    if (id !== undefined && toast.isActive(id)) {
      toast.update(id, { type: "default", isLoading: true, render: content });
      return id;
    }

    return toast.loading(content, { isLoading: true, type: "default", toastId: id }) as string;
  }

  public confirmation(content: string, options: InterfaceNotificationConfirmationOptions): string {
    let answered = false;

    return toast(
      ({ closeToast }) =>
        createElement(NotificationConfirmationComponent, {
          message: content,
          acceptLabel: options.acceptLabel,
          rejectLabel: options.rejectLabel,
          onAccept: () => {
            if (answered) return;

            answered = true;
            if (options.closeOnAccept ?? true) closeToast();
            options.onAccept();
          },
          onReject: () => {
            if (answered) return;

            answered = true;
            closeToast();
            options.onReject?.();
          },
        }),
      {
        className: "orbit-toast-confirmation",
        type: "warning",
        autoClose: false,
        closeOnClick: false,
        closeButton: false,
        draggable: false,
        hideProgressBar: true,
      },
    ) as string;
  }

  public close(id: string): void {
    toast.dismiss(id);
  }
}

export const notificationService = new NotificationService();
