// QUEUES MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema } from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { IQueueData } from "./types.queues";

/*----------------------------------
- SCHEMA
----------------------------------*/

const QueueSchema = new Schema<IQueueData>(
  {
    name: { type: String, required: true, unique: true },
    jobs: [{ type: Schema.Types.ObjectId, ref: "Job", required: true }],
    data: { type: Object, default: {} },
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

export const QueueModel = connections["queue"].model<IQueueData>("Queue", QueueSchema);
