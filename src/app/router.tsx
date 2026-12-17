import { Navigate, createBrowserRouter } from "react-router";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

export const router = createBrowserRouter([
  {
    path: ROUTE_CONSTANT.AUTH_KEY_SETUP,
    lazy: () => import("@/app/routes/keySetup.route"),
  },
  {
    lazy: () => import("@/app/routes/protectedMainLayout.route"),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTE_CONSTANT.CONVERSATIONS} replace />,
      },
      {
        path: ROUTE_CONSTANT.SETTINGS,
        lazy: async () => {
          const { SettingsLayout } = await import("@/features/settings/layouts/settings/settings.layout");
          return { Component: SettingsLayout };
        },
        children: [
          {
            element: <Navigate to="keys" replace />,
          },
          {
            path: "keys",
            lazy: async () => {
              const { KeysSettingPage } = await import("@/features/settings/pages/keysSettings/keysSetting.page");
              return { Component: KeysSettingPage };
            },
          },
          {
            path: "account",
            lazy: async () => {
              const { AccountSettingPage } =
                await import("@/features/settings/pages/accountSettings/accountSetting.page");
              return { Component: AccountSettingPage };
            },
          },
          {
            path: "interface",
            lazy: async () => {
              const { InterfaceSettingPage } =
                await import("@/features/settings/pages/interfaceSettings/interfaceSetting.page");
              return { Component: InterfaceSettingPage };
            },
          },
        ],
      },
      {
        path: ROUTE_CONSTANT.REPLAY,
        lazy: async () => {
          const { ReplaysPage } = await import("@/features/replays/pages/replays/replays.page");
          return { Component: ReplaysPage };
        },
      },
      {
        path: ROUTE_CONSTANT.PEERS,
        lazy: async () => {
          const { PeersPage } = await import("@/features/peers/pages/peers/peers.page");
          return { Component: PeersPage };
        },
      },
      {
        path: ROUTE_CONSTANT.CONVERSATIONS,
        lazy: async () => {
          const { ConversationsPage } = await import("@/features/conversations/pages/conversations/conversations.page");
          return { Component: ConversationsPage };
        },
      },
      {
        path: "*",
        element: <Navigate to={ROUTE_CONSTANT.CONVERSATIONS} replace />,
      },
    ],
  },
]);
