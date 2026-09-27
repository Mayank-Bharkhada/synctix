// JOBS SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import { JobModel } from "@/modules/jobs/model.jobs";

// TYPES
import { IJob } from "./types.jobs";

/*----------------------------------
- SERVICE
----------------------------------*/

export class JobService {
  static async create(payload: Partial<IJob>) {
    const job = new JobModel(payload);
    return job.save();
  }

  static async update(id: string, payload: Partial<IJob>) {
    return JobModel.findByIdAndUpdate(id, payload, { new: true }).lean();
  }

  static async delete(id: string) {
    return JobModel.findByIdAndDelete(id).lean();
  }

  // Only returns jobs currently set to active
  static async getActive() {
    return JobModel.find({ status: "active" }).lean();
  }

  static async getByName(name: string) {
    return JobModel.findOne({ name }).lean();
  }
}
