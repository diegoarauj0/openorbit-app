import { GlobalStyles } from "@/shared/styles/global.styles";
import { ToastStyles } from "@/shared/styles/toast.styles";
import { RouterProvider } from "react-router";
import { ToastContainer } from "react-toastify";
import { AppProvider } from "./app.provider";
import { router } from "./router";

export default function App() {
  return (
    <AppProvider>
      <GlobalStyles />
      <ToastStyles />
      <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        theme="dark"
        aria-label="Notificações"
        autoClose={4000}
        newestOnTop
        closeOnClick={false}
        pauseOnFocusLoss
        draggable="touch"
        limit={4}
      />
    </AppProvider>
  );
}
