// QUEUES SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import { QueueModel } from "./model.queues";

// TYPES
import { IQueueData } from "./types.queues";

/*----------------------------------
- SERVICE
----------------------------------*/

export class QueueService {
  async create(payload: Partial<IQueueData>): Promise<IQueueData> {
    const queue = new QueueModel(payload);
    await queue.save();
    return queue.toObject();
  }

  async update(id: string, payload: Partial<IQueueData>): Promise<IQueueData | null> {
    return QueueModel.findByIdAndUpdate(id, payload, { new: true }).lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await QueueModel.findByIdAndDelete(id).lean();
    return !!result;
  }

  // Returns active queues with their jobs populated
  async getActive(): Promise<IQueueData[]> {
    return QueueModel.find({ status: "active" }).populate("jobs").lean();
  }
}
