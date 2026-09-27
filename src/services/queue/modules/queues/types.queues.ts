// QUEUES TYPES FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Document, Types } from "mongoose";

// TYPES
import { IJob } from "@/services/queue/modules/jobs/types.jobs";
import { QueueName } from "@/services/queue/shared/types/types";

/*----------------------------------
- TYPES
----------------------------------*/

export type IQueue = Document<Types.ObjectId> & {
  _id?: Types.ObjectId;
  name: QueueName;
  jobs: IJob[];            // populated job documents
  cron: string;
  data: Record<string, any>; // arbitrary queue-level metadata
  status: "active" | "deactive";
};
