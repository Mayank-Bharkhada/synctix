// QUEUE SEED FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Types } from "mongoose";

// MODELS
import { JobModel } from "@/services/queue/modules/jobs/model.jobs";
import { QueueModel } from "@/services/queue/modules/queues/model.queues";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

// TYPES
import { IQueue } from "@/services/queue/modules/queues/types.queues";
import { IJob } from "@/services/queue/modules/jobs/types.jobs";

/*----------------------------------
- SEED
----------------------------------*/

const seedQueue = async () => {
  try {
    // Ensure log queue exists
    let logQueue = await QueueModel.findOne({ name: "log" }).lean<IQueue>();
    if (!logQueue) {
      logQueue = (await QueueModel.create({
        name: "log",
        jobs: [],
        data: {},
        status: "active",
      })).toObject() as IQueue;
      Logger.info("Created default log queue");
    }

    // Ensure log job exists
    let logJob = await JobModel.findOne({ name: "log" }).lean<IJob>();
    if (!logJob) {
      logJob = (await JobModel.create({
        name: "log",
        queue: logQueue._id,
        options: {
          repeat: {
            pattern: "*/1 * * * *",
            tz: "UTC",
          },
        },
        status: "active",
      })).toObject() as IJob;

      // Push new job ref onto the queue and persist
      await QueueModel.findByIdAndUpdate(logQueue._id, {
        $push: { jobs: logJob._id as Types.ObjectId },
      });

      Logger.info("Created default log job");
    }
  } catch (error) {
    Logger.error("❌ Error seeding queue data:", error);
  }
};

export default seedQueue;
