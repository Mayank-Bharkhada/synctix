// JOBS MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema } from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { IJobData } from "./types.jobs";

/*----------------------------------
- SCHEMA
----------------------------------*/

// Embedded frequency config — no separate _id needed
const FrequencySchema = new Schema(
  {
    name: { type: String, required: true },
    runEvery: { type: Number, required: true },
    evaluationPeriod: { type: Number, required: true },
  },
  { _id: false }
);

const ConfigSchema = new Schema(
  {
    frequencies: { type: [FrequencySchema], default: [] },
  },
  { _id: false }
);

const JobSchema = new Schema<IJobData>(
  {
    name: { type: String, unique: true, required: true },
    queue: { type: Schema.Types.ObjectId, ref: "Queue", required: true, index: true },
    options: { type: Object, default: {} }, // BullMQ job options
    configs: { type: ConfigSchema, default: {} },
    status: {
      type: String,
      enum: ["active", "deactive"],
      default: "deactive",
    },
  },
  { timestamps: true }
);

/*----------------------------------
- MODEL
----------------------------------*/

export const JobModel = connections["queue"].model<IJobData>("Job", JobSchema);
