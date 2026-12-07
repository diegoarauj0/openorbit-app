import { PeerKeyPairRequired } from "@/features/auth/components/peerKeyPairRequired/peerKeyPairRequired.component";
import { KeysSettingPage } from "@/features/settings/pages/keysSettings/keysSetting.page";
import { SettingsLayout } from "@/features/settings/layouts/settings/settings.layout";
import { KeySetupPage } from "@/features/auth/pages/keySetup/keySetup.page";
import { MainLayout } from "@/shared/layouts/main/main.layout";
import { createBrowserRouter, Navigate } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/auth/key-setup",
    element: <KeySetupPage />,
  },
  {
    element: (
      <PeerKeyPairRequired>
        <MainLayout />
      </PeerKeyPairRequired>
    ),
    children: [
      {
        path: "/settings",
        element: <SettingsLayout />,
        children: [
          {
            path: "keys",
            element: <KeysSettingPage />,
          },
          {
            path: "",
            element: <Navigate to={"/settings/keys"} />,
          },
        ],
      },
    ],
  },
]);
