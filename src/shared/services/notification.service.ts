import { toast } from "react-toastify";

class NotificationService {
  public readonly CLOSE_IN_MS: number = 5000;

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

  public loading(content: string, id?: string): string {
    if (id !== undefined && toast.isActive(id)) {
      toast.update(id, { type: "default", isLoading: true, render: content });
      return id;
    }

    return toast.loading(content, { isLoading: true, type: "default", toastId: id }) as string;
  }

  public close(id: string): void {
    toast.dismiss(id);
  }
}

export const notificationService = new NotificationService();
