import { PeerKeyPairRequired } from "@/features/auth/components/peerKeyPairRequired/peerKeyPairRequired.component";
import { ConversationsPage } from "@/features/conversations/pages/conversations/conversations.page";
import { KeysSettingPage } from "@/features/settings/pages/keysSettings/keysSetting.page";
import { AccountSettingPage } from "@/features/settings/pages/accountSettings/accountSetting.page";
import { SettingsLayout } from "@/features/settings/layouts/settings/settings.layout";
import { ReplaysPage } from "@/features/replays/pages/replays/replays.page";
import { PeersPage } from "@/features/peers/pages/peers/peers.page";
import { KeySetupPage } from "@/features/auth/pages/keySetup/keySetup.page";
import { MainLayout } from "@/shared/layouts/main/main.layout";
import { Navigate, createBrowserRouter } from "react-router";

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
        index: true,
        element: <Navigate to="/conversations" replace />,
      },
      {
        path: "/settings",
        element: <SettingsLayout />,
        children: [
          {
            path: "keys",
            element: <KeysSettingPage />,
          },
          {
            path: "account",
            element: <AccountSettingPage />,
          },
        ],
      },
      {
        path: "/replay",
        element: <ReplaysPage />,
      },
      {
        path: "/peers",
        element: <PeersPage />,
      },
      {
        path: "/conversations",
        element: <ConversationsPage />,
      },
      {
        path: "*",
        element: <Navigate to="/conversations" replace />,
      },
    ],
  },
]);
