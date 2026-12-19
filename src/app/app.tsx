import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { NotificationContainerComponent } from "@/shared/components/notificationContainer/notificationContainer.component";
import { GlobalStyles } from "@/shared/styles/global.style";
import { RouterProvider } from "react-router";
import { AppProvider } from "./providers/app.provider";
import { AppBootstrapProvider } from "./bootstrap/appBootstrap.provider";
import { router } from "./router";

const appPlatform = import.meta.env.VITE_APP_PLATFORM ?? "site";
const isSiteRuntime = appPlatform === "site";

export default function App() {
  return (
    <AppProvider>
      <AppBootstrapProvider>
        <GlobalStyles />

        <RouterProvider router={router} />
        <NotificationContainerComponent />
        {isSiteRuntime && <Analytics />}
        {isSiteRuntime && <SpeedInsights />}
      </AppBootstrapProvider>
    </AppProvider>
  );
}
