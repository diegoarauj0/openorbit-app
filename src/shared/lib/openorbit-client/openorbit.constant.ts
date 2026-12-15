export const OPEN_ORBIT_CONSTANT = {
  EVENT_NAME: {
    //Auth
    AUTH_START: "reply.auth.start",
    AUTH_CHALLENGE: "push.auth.challenge",
    AUTH_VERIFY: "reply.auth.verify",
    AUTH_VERIFY_RESULT: "push.auth.verify",
    AUTH_LOGOUT: "reply.auth.logout",

    //Peer
    PEER_LIST: "reply.peer.list",
    PEER_LIST_RESULT: "push.peer.list",
    PEER_LOOKUP: "reply.peer.lookup",
    PEER_LOOKUP_RESULT: "push.peer.lookup",

    //Message
    MESSAGE_SEND: "reply.message.send",
    MESSAGE_DELIVERED: "push.message.delivered",
    MESSAGE_RECEIVED: "push.message.received",

    //Peer Message
    PEER_CONTACT_REQUEST: "peer.contact.request",
    PEER_CONTACT_RESPONSE: "peer.contact.response",
    PEER_CONTACT_KEY_EXCHANGE: "peer.contact.key_exchange",
    PEER_CONTACT_KEY_EXCHANGE_CONFIRMED: "peer.contact.key_exchange_confirmed",
    PEER_CHAT_MESSAGE: "peer.chat.message",
    PEER_CHAT_MESSAGE_SYNC_REQUEST: "peer.chat.message.sync_request",
    PEER_CHAT_MESSAGE_SYNC_RESPONSE: "peer.chat.message.sync_response",
  },

  SYSTEM_EVENT_NAME: {
    EXCEPTION: "push.exception",
  },

  REPLAY: {
    MAX_ATTEMPTS: 5,
    RECONNECT_DELAY_STEP_MS: 2500,
    REQUEST_TIMEOUT_MS: 5000,
  },
} as const;
