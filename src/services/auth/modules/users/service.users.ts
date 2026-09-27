// USERS SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import UserModel from "./model.users";

// TYPES
import { IUserData } from "@/services/auth/shared/types/types.auth";

/*----------------------------------
- SERVICE
----------------------------------*/

export default class UserService {
  async create(data: Partial<IUserData>): Promise<IUserData> {
    const user = new UserModel(data);
    await user.save();
    return user.toObject();
  }

  async findById(id: string): Promise<IUserData | null> {
    return UserModel.findById(id).populate("role").lean();
  }

  async findByEmail(email: string): Promise<IUserData | null> {
    return UserModel.findOne({ email }).populate("role").lean();
  }

  // Includes password field — use only for auth flows
  async findByEmailForAuth(email: string): Promise<IUserData | null> {
    return UserModel.findOne({ email }).select("+password").populate("role").lean();
  }

  async update(id: string, data: Partial<IUserData>): Promise<IUserData | null> {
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
