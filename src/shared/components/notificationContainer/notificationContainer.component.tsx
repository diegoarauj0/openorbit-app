import { NotificationStyles } from "@/shared/styles/notification.styles";
import { ToastContainer } from "react-toastify";

export function NotificationContainerComponent() {
  return (
    <>
      <NotificationStyles />
      <ToastContainer
        position="top-right"
        theme="dark"
        aria-label="Notificações"
        autoClose={4000}
        newestOnTop
        closeOnClick={true}
        pauseOnFocusLoss
        draggable="touch"
        limit={4}
      />
    </>
  );
}
