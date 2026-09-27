// ROLES SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Types } from "mongoose";

// MODEL
import RoleModel from "./model.role";

// TYPES
import { IRoleData } from "@/services/auth/shared/types/types.auth";

/*----------------------------------
- SERVICE
----------------------------------*/

export default class RoleService {
  async create(data: Partial<IRoleData>): Promise<IRoleData> {
    const role = new RoleModel(data);
    await role.save();
    return role.toObject();
  }

  async findById(id: Types.ObjectId): Promise<IRoleData | null> {
    return RoleModel.findById(id).lean();
  }

  async findByType(type: string): Promise<IRoleData | null> {
    return RoleModel.where("type").equals(type).findOne().lean();
  }

  async findAll(): Promise<IRoleData[]> {
    return RoleModel.find().lean();
  }

  async update(id: Types.ObjectId, data: Partial<IRoleData>): Promise<IRoleData | null> {
    return RoleModel.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id: Types.ObjectId): Promise<boolean> {
    const result = await RoleModel.findByIdAndDelete(id).lean();
    return !!result;
  }
}
