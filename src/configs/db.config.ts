// DB CONFIG FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import mongoose from "mongoose";

// CONSTANTS
import { connections, DB_MAP } from "@/shared/constants/db.constant";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

/*----------------------------------
- HELPERS
----------------------------------*/

const connect = async () => {
  await Promise.all(
    Object.entries(DB_MAP).map(async ([name, url]) => {
      try {
        const conn = mongoose.createConnection(url);
        await conn.asPromise();
        connections[name] = conn;
        Logger.info(`MongoDB [${name}] connected`);
      } catch (err) {
        Logger.error(`MongoDB [${name}] connection error:`, err);
        process.exit(1);
      }
    })
  );
};

const disconnect = async () => {
  await Promise.all(
    Object.entries(connections).map(async ([name, conn]) => {
      try {
        await conn.close();
        Logger.info(`MongoDB [${name}] disconnected`);
      } catch (err) {
        Logger.error(`MongoDB [${name}] disconnect error:`, err);
      }
    })
  );
};

/*----------------------------------
- EXPORT
----------------------------------*/

const dbConfig = {
  connect,
  disconnect,
};

export default dbConfig;
