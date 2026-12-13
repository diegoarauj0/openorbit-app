import { openDB, type DBSchema, type IDBPDatabase } from "idb";

export const OPEN_ORBIT_DATABASE = {
  NAME: "openorbit",
  VERSION: 1,
  STORE: {
    PEERS: "peers",
  },
} as const;

const DATABASE_STORES = [
  {
    name: OPEN_ORBIT_DATABASE.STORE.PEERS,
    keyPath: "id",
  },
] as const;

let databasePromise: Promise<IDBPDatabase> | null = null;

export function getOpenOrbitDatabase<SchemaType extends DBSchema>(): Promise<IDBPDatabase<SchemaType>> {
  if (databasePromise === null) {
    databasePromise = openDB(OPEN_ORBIT_DATABASE.NAME, OPEN_ORBIT_DATABASE.VERSION, {
      upgrade(database) {
        for (const store of DATABASE_STORES) {
          if (!database.objectStoreNames.contains(store.name)) {
            database.createObjectStore(store.name, { keyPath: store.keyPath });
          }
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
