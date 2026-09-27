// USERS MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// BCRYPT
import bcrypt from "bcrypt";

// MONGOOSE
import mongoose, { Schema, Types } from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { IUser } from "@/services/auth/types.auth";

// MODELS
import RoleModel from "@/services/auth/modules/roles/model.role";

/*----------------------------------
- SCHEMA
----------------------------------*/

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, select: false }, // excluded from queries by default
    role: { type: Schema.Types.ObjectId, ref: "Role", required: true },
  },
  { timestamps: true }
);

// Hash password before save; assign default "user" role if none provided
userSchema.pre<IUser>("save", async function (next) {
  if (this.isModified("password")) {
    const saltRounds = 12;
    this.password = await bcrypt.hash(this.password, saltRounds);
  }

  if (!this.role) {
    const userRole = await RoleModel.findOne({ type: "user" });
    if (userRole) this.role = userRole._id as Types.ObjectId;
  }

  next();
});

// Instance method for plain-text password comparison
userSchema.methods.comparePassword = async function (plain: string) {
  return bcrypt.compare(plain, this.password);
};

/*----------------------------------
- MODEL
----------------------------------*/

const UserModel = connections["auth"].model<IUser>("User", userSchema);

export default UserModel;
