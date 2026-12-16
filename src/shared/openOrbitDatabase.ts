import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { LoggerService } from "@/shared/services/logger.service";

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

export interface OpenOrbitDatabaseSchema extends DBSchema {
  [OPEN_ORBIT_DATABASE.STORE.PEERS]: {
    key: string;
    value: InterfaceStoredPeer;
  };
  [OPEN_ORBIT_DATABASE.STORE.MESSAGES]: {
    key: string;
    value: InterfaceStoredMessage;
    indexes: {
      [OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID]: string;
      [OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ORDER]: [string, number, string, string];
    };
  };
}

const logger = new LoggerService("OpenOrbitDatabase");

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

let databasePromise: Promise<IDBPDatabase<OpenOrbitDatabaseSchema>> | null = null;

export function getOpenOrbitDatabase(): Promise<IDBPDatabase<OpenOrbitDatabaseSchema>> {
  if (databasePromise === null) {
    databasePromise = openDB<OpenOrbitDatabaseSchema>(OPEN_ORBIT_DATABASE.NAME, OPEN_ORBIT_DATABASE.VERSION, {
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
      logger.error("Falha ao abrir IndexedDB.", error);
      throw error;
    });
  }

  return databasePromise;
}
