import { openDB, type DBSchema, type IDBPDatabase } from "idb";

export const OPEN_ORBIT_DATABASE = {
  NAME: "openorbit",
  VERSION: 3,
  STORE: {
    PEERS: "peers",
    MESSAGES: "messages",
  },
  INDEX: {
    MESSAGES_BY_CONVERSATION_ID: "byConversationId",
    MESSAGES_BY_CONVERSATION_ORDER: "byConversationOrder",
  },
} as const;

const DATABASE_STORES = [
  {
    name: OPEN_ORBIT_DATABASE.STORE.PEERS,
    keyPath: "id",
  },
  {
    name: OPEN_ORBIT_DATABASE.STORE.MESSAGES,
    keyPath: "id",
  },
] as const;

let databasePromise: Promise<IDBPDatabase> | null = null;

export function getOpenOrbitDatabase<SchemaType extends DBSchema>(): Promise<IDBPDatabase<SchemaType>> {
  if (databasePromise === null) {
    databasePromise = openDB(OPEN_ORBIT_DATABASE.NAME, OPEN_ORBIT_DATABASE.VERSION, {
      upgrade(database, _oldVersion, _newVersion, transaction) {
        for (const store of DATABASE_STORES) {
          if (!database.objectStoreNames.contains(store.name)) {
            database.createObjectStore(store.name, { keyPath: store.keyPath });
          }
        }

        const messagesStore = transaction.objectStore(OPEN_ORBIT_DATABASE.STORE.MESSAGES);

        if (!messagesStore.indexNames.contains(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID)) {
          messagesStore.createIndex(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID, "conversationId");
        }

        if (!messagesStore.indexNames.contains(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ORDER)) {
          messagesStore.createIndex(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ORDER, [
            "conversationId",
            "depth",
            "receivedAt",
            "hash",
          ]);
        }
      },
    }).catch((error: unknown) => {
      databasePromise = null;
      console.error(error);
      throw error;
    });
  }

  return databasePromise as Promise<IDBPDatabase<SchemaType>>;
}
