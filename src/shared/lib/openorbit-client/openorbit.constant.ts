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
  },

  REPLAY: {
    MAX_ATTEMPTS: 5,
  },
};
