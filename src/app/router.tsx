import { Navigate, createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/auth/key-setup",
    lazy: () => import("@/app/routes/keySetup.route"),
  },
  {
    lazy: () => import("@/app/routes/protectedMainLayout.route"),
    children: [
      {
        index: true,
        element: <Navigate to="/conversations" replace />,
      },
      {
        path: "/settings",
        lazy: async () => {
          const { SettingsLayout } = await import("@/features/settings/layouts/settings/settings.layout");
          return { Component: SettingsLayout };
        },
        children: [
          {
            index: true,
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
        ],
      },
      {
        path: "/replay",
        lazy: async () => {
          const { ReplaysPage } = await import("@/features/replays/pages/replays/replays.page");
          return { Component: ReplaysPage };
        },
      },
      {
        path: "/peers",
        lazy: async () => {
          const { PeersPage } = await import("@/features/peers/pages/peers/peers.page");
          return { Component: PeersPage };
        },
      },
      {
        path: "/conversations",
        lazy: async () => {
          const { ConversationsPage } = await import("@/features/conversations/pages/conversations/conversations.page");
          return { Component: ConversationsPage };
        },
      },
      {
        path: "*",
        element: <Navigate to="/conversations" replace />,
      },
    ],
  },
]);
