// ROLES MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import mongoose from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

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

const RoleModel = connections["auth"].model<IRole>("Role", roleSchema);

export default RoleModel;
