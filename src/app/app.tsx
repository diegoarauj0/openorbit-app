import { NotificationContainerComponent } from "@/shared/components/notificationContainer/notificationContainer.component";
import { GlobalStyles } from "@/shared/styles/global.styled";
import { RouterProvider } from "react-router";
import { AppProvider } from "./providers/app.provider";
import { AppBootstrapProvider } from "./bootstrap/appBootstrap.provider";
import { router } from "./router";

export default function App() {
  return (
    <AppProvider>
      <AppBootstrapProvider>
        <GlobalStyles />

        <RouterProvider router={router} />
        <NotificationContainerComponent />
      </AppBootstrapProvider>
    </AppProvider>
  );
}
