// JOBS TYPES FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Document, Types } from "mongoose";

// BULLMQ
import { JobsOptions } from "bullmq";

// TYPES
import { IQueue } from "@/services/queue/modules/queues/types.queues";
import { JobName } from "@/services/queue/shared/types/types";

/*----------------------------------
- TYPES
----------------------------------*/

// How often a job runs and over what evaluation window
export type IFrequencyConfig = {
  name: string;
  runEvery: number;        // seconds between runs
  evaluationPeriod: number; // seconds to look back when choosing frequency
};

export type IJobConfigs = {
  frequencies: IFrequencyConfig[];
};

export type IJob = Document<Types.ObjectId> & {
  _id?: Types.ObjectId;
  name: JobName;
  queue: IQueue;
  options: JobsOptions; // BullMQ job options (delay, retries, etc.)
  configs: IJobConfigs;
  status: "active" | "deactive";
};
