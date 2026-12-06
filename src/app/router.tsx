import { createBrowserRouter } from "react-router";
import { KeySetupPage } from "@/features/auth/pages/keySetup/keySetup.page";

export const router = createBrowserRouter([
  {
    path: "/auth/key-setup",
    element: <KeySetupPage />,
  },
]);
