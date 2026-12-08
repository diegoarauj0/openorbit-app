import { NotificationContainerComponent } from "@/shared/components/notificationContainer/notificationContainer.component";
import { GlobalStyles } from "@/shared/styles/global.styles";
import { RouterProvider } from "react-router";
import { AppProvider } from "./app.provider";
import { router } from "./router";

export default function App() {
  return (
    <AppProvider>
      <GlobalStyles />

      <RouterProvider router={router} />
      <NotificationContainerComponent />
    </AppProvider>
  );
}
