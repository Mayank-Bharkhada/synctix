// ROLES MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import mongoose from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { IRoleData } from "@/services/auth/shared/types/types.auth";

/*----------------------------------
- SCHEMA
----------------------------------*/

const roleSchema = new mongoose.Schema<IRoleData>(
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

const RoleModel = connections["auth"].model<IRoleData>("Role", roleSchema);

export default RoleModel;
