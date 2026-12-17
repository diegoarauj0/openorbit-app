import { NotificationStyles } from "@/shared/styles/notification.style";
import { ToastContainer } from "react-toastify";
import { useTranslation } from "react-i18next";

export function NotificationContainerComponent() {
  const { t } = useTranslation("common");

  return (
    <>
      <NotificationStyles />
      <ToastContainer
        position="top-right"
        theme="dark"
        aria-label={t("ARIA.NOTIFICATIONS")}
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
