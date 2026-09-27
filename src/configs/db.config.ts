// DB CONFIG FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import mongoose from "mongoose";

// CONFIG
import envConfigs from "@/configs/env.config";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

/*----------------------------------
- HELPERS
----------------------------------*/

const connect = async () => {
  try {
    await mongoose.connect(envConfigs.db.matching.url);
    Logger.info("MongoDB connected");
  } catch (err) {
    Logger.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

const disconnect = async () => {
  try {
    await mongoose.disconnect();
    Logger.info("✅ MongoDB disconnected");
  } catch (err) {
    Logger.error("❌ Error disconnecting MongoDB:", err);
  }
};

/*----------------------------------
- EXPORT
----------------------------------*/

const dbConfig = {
  connect,
  disconnect,
};

export default dbConfig;
