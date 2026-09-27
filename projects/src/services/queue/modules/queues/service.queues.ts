// QUEUES SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import { QueueModel } from "@/modules/queues/model.queues";

// TYPES
import { IQueue } from "./types.queues";

/*----------------------------------
- SERVICE
----------------------------------*/

export class QueueService {
  async create(payload: Partial<IQueue>) {
    const queue = new QueueModel(payload);
    return queue.save();
  }

  async update(id: string, payload: Partial<IQueue>) {
    return QueueModel.findByIdAndUpdate(id, payload, { new: true }).lean();
  }

  async delete(id: string) {
    return QueueModel.findByIdAndDelete(id).lean();
  }

  // Returns active queues with their jobs populated
  async getActive() {
    return QueueModel.find({ status: "active" }).populate("jobs").lean();
  }
}
