// QUEUES MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema, model } from "mongoose";

// TYPES
import { IQueue } from "./types.queues";

/*----------------------------------
- SCHEMA
----------------------------------*/

const QueueSchema = new Schema<IQueue>(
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

export const QueueModel = model<IQueue>("Queue", QueueSchema);
