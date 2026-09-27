// USERS SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import UserModel from "./model.users";

// TYPES
import { IUser } from "@/services/auth/types.auth";

/*----------------------------------
- SERVICE
----------------------------------*/

export default class UserService {
  // Create and persist a new user
  async create(data: Partial<IUser>): Promise<IUser> {
    const user = new UserModel(data);
    await user.save();
    return user;
  }

  async findById(id: string): Promise<IUser | null> {
    return UserModel.findById(id).populate("role").lean();
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return UserModel.findOne({ email }).populate("role").lean();
  }

  // Includes password field — use only for auth flows
  async findByEmailForAuth(email: string) {
    return UserModel.findOne({ email }).select("+password").populate("role").lean();
  }

  async findAllByTenant(tenantId: string): Promise<IUser[]> {
    return UserModel.find({ tenant: tenantId }).populate("role").lean();
  }

  async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(id, data, { new: true }).populate("role").lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await UserModel.findByIdAndDelete(id).lean();
    return !!result;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const result = await UserModel.exists({ email });
    return !!result;
  }
}
