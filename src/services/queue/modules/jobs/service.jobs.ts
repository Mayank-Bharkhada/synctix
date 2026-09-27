// JOBS SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import { JobModel } from "./model.jobs";

// TYPES
import { IJobData } from "./types.jobs";

/*----------------------------------
- SERVICE
----------------------------------*/

export class JobService {
  static async create(payload: Partial<IJobData>): Promise<IJobData> {
    const job = new JobModel(payload);
    await job.save();
    return job.toObject();
  }

  static async update(id: string, payload: Partial<IJobData>): Promise<IJobData | null> {
    return JobModel.findByIdAndUpdate(id, payload, { new: true }).lean();
  }

  static async delete(id: string): Promise<boolean> {
    const result = await JobModel.findByIdAndDelete(id).lean();
    return !!result;
  }

  static async getActive(): Promise<IJobData[]> {
    return JobModel.find({ status: "active" }).lean();
  }

  static async getByName(name: string): Promise<IJobData | null> {
    return JobModel.where("name").equals(name).findOne().lean();
  }
}
