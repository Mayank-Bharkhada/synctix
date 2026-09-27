// ENV CONFIG FILE

/*----------------------------------
 - IMPORTS
----------------------------------*/

// DOTENV
import dotenv from "dotenv";

// ZOD
import { z } from "zod";

/*----------------------------------
- CONFIGS
----------------------------------*/
dotenv.config();

// SCHEMA
const envSchema = z.object({
  // App configuration
  PORT: z.coerce.number().min(1),
  NODE_ENV: z.string().nonempty(),
  CORS_ORIGIN: z.string().nonempty(),
  SERVICE_NAME: z.enum(["auth", "queue"]),
  SERVER_TYPE: z.enum(["api", "crons", "webhooks"]),

  // Auth
  JWT_SECRET_KEY: z.string().nonempty(),

  // DB
  AUTH_DATABASE_URL: z.string().nonempty(),
  QUEUE_DATABASE_URL: z.string().nonempty(),

  // AWS
  AWS_REGION: z.string().nonempty(),

  // DEFAULT
  DEFAULT_ADMIN_EMAIL: z.string().nonempty(),
  DEFAULT_ADMIN_PASSWORD: z.string().nonempty(),

  // REDIS - LOCAL (ephemeral, single-server data)
  REDIS_LOCAL_HOST: z.string().default("127.0.0.1"),
  REDIS_LOCAL_PORT: z.coerce.number().default(6379),
  REDIS_LOCAL_PASSWORD: z.string().optional(),
  REDIS_LOCAL_DB: z.coerce.number().default(0),

  // REDIS - QUEUE (BullMQ job queues)
  REDIS_QUEUE_HOST: z.string().nonempty(),
  REDIS_QUEUE_PORT: z.coerce.number().default(6379),
  REDIS_QUEUE_PASSWORD: z.string().optional(),
  REDIS_QUEUE_DB: z.coerce.number().default(0),

  // REDIS - CLOUD (shared across all server instances)
  REDIS_CLOUD_HOST: z.string().nonempty(),
  REDIS_CLOUD_PORT: z.coerce.number().default(6379),
  REDIS_CLOUD_PASSWORD: z.string().optional(),
  REDIS_CLOUD_DB: z.coerce.number().default(0),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  throw new Error(
    `Invalid environment variables: ${JSON.stringify(
      parsedEnv.error.issues,
      null,
      2,
    )}`,
  );
}

const envVars = parsedEnv.data;

const envConfig = {
  app: {
    port: envVars.PORT,
    nodeEnv: envVars.NODE_ENV,
    serviceName: envVars.SERVICE_NAME,
    serverType: envVars.SERVER_TYPE,
    cors: {
      origin: envVars.CORS_ORIGIN,
    },
  },
  auth: {
    jwtSecretKey: envVars.JWT_SECRET_KEY,
  },
  db: {
    auth: {
      url: envVars.AUTH_DATABASE_URL,
    },
    queue: {
      url: envVars.QUEUE_DATABASE_URL,
    },
  },
  aws: {
    region: envVars.AWS_REGION,
  },
  default: {
    admin: {
      email: envVars.DEFAULT_ADMIN_EMAIL,
      password: envVars.DEFAULT_ADMIN_PASSWORD,
    },
  },
  redis: {
    local: {
      host: envVars.REDIS_LOCAL_HOST,
      port: envVars.REDIS_LOCAL_PORT,
      password: envVars.REDIS_LOCAL_PASSWORD,
      db: envVars.REDIS_LOCAL_DB,
    },
    queue: {
      host: envVars.REDIS_QUEUE_HOST,
      port: envVars.REDIS_QUEUE_PORT,
      password: envVars.REDIS_QUEUE_PASSWORD,
      db: envVars.REDIS_QUEUE_DB,
    },
    cloud: {
      host: envVars.REDIS_CLOUD_HOST,
      port: envVars.REDIS_CLOUD_PORT,
      password: envVars.REDIS_CLOUD_PASSWORD,
      db: envVars.REDIS_CLOUD_DB,
    },
  },
} as const;

export default envConfig;
