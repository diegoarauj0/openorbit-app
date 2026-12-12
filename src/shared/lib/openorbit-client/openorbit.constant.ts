export const OPEN_ORBIT_CONSTANT = {
  EVENT_NAME: {
    //Auth
    ON_AUTHENTICATE: "push.auth.authenticate",
    AUTHENTICATE: "reply.auth.authenticate",
    ON_VERIFY: "push.auth.verify",
    VERIFY: "reply.auth.verify",
    LOGOUT: "reply.auth.logout",

    //Peer
    FIND_ALL_PEERS: "reply.peer.find_all_peers",
    ON_FIND_ALL_PEERS: "push.peer.find_all_peers",
    FIND_PEER_BY_PUBLIC_KEY: "reply.peer.find_peer_by_public_key",
    ON_FIND_PEER_BY_PUBLIC_KEY: "push.peer.find_peer_by_public_key",

    //Message
    SEND_MESSAGE: "reply.peer.send_message",
    ON_MESSAGE_DELIVERED: "push.peer.message_delivered",
    ON_MESSAGE_RECEIVE: "push.peer.message_receive",
  },

  SYSTEM_EVENT_NAME: {
    EXCEPTION: "exception",
  },

  REPLAY: {
    MAX_ATTEMPTS: 5,
    RECONNECT_DELAY_STEP_MS: 2500,
    REQUEST_TIMEOUT_MS: 5000,
  },
} as const;
