// ROLES MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import mongoose from "mongoose";

// TYPES
import { IRole } from "@/services/auth/types.auth";

/*----------------------------------
- SCHEMA
----------------------------------*/

const roleSchema = new mongoose.Schema<IRole>(
  {
    type: {
      type: String,
      required: true,
      unique: true,
      enum: ["owner", "admin", "user"],
    },
    description: { type: String },
  },
  { timestamps: true },
);

/*----------------------------------
- MODEL
----------------------------------*/

const RoleModel = mongoose.model<IRole>("Role", roleSchema);

export default RoleModel;
