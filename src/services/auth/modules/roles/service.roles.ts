// ROLES SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Types } from "mongoose";

// MODEL
import RoleModel from "./model.role";

// TYPES
import { IRole } from "@/services/auth/types.auth";

/*----------------------------------
- SERVICE
----------------------------------*/

export default class RoleService {
  async create(data: Partial<IRole>): Promise<IRole> {
    const role = new RoleModel(data);
    await role.save();
    return role;
  }

  async findById(id: Types.ObjectId): Promise<IRole | null> {
    return RoleModel.findById(id).lean();
  }

  async findByType(type: string): Promise<IRole | null> {
    return RoleModel.findOne({ type }).lean();
  }

  async findAll(): Promise<IRole[]> {
    return RoleModel.find().lean();
  }

  async update(id: Types.ObjectId, data: Partial<IRole>): Promise<IRole | null> {
    return RoleModel.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id: Types.ObjectId): Promise<boolean> {
    const result = await RoleModel.findByIdAndDelete(id).lean();
    return !!result;
  }
}
