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
    SEND_MESSAGE: "reply.message.send",
    ON_MESSAGE_DELIVERED: "push.message.send.delivered",
    ON_MESSAGE_RECEIVE: "push.message.send.receive",

    //Peer Message
    PEER_REQUEST: "peer.request",
    PEER_RESPONSE: "peer.response",

    KEY_EXCHANGE: "peer.key.exchange",
    KEY_EXCHANGE_CONFIRMED: "peer.key.exchange.confirmed",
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
