// AUTH TYPES FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// EXPRESS
import { Request } from "express";

// MONGOOSE
import { Document, Types } from "mongoose";

// ZOD
import { z } from "zod";

// SCHEMA
import { signInSchema } from "./schema.auth";

/*----------------------------------
- TYPES
----------------------------------*/

// User role levels
export type RolesType = "owner" | "admin" | "user";

export type IRole = Document<Types.ObjectId> & {
  _id?: Types.ObjectId;
  type: RolesType;
  description: string;
};

export type IUser = Document<Types.ObjectId> & {
  _id?: Types.ObjectId;
  email: string;
  password: string;
  role: Types.ObjectId | IRole;
};

// Extends Express Request to carry the authenticated user
export type AuthenticatedRequest = Request & {
  user?: IUser;
};

// Inferred from signInSchema for consistent typing
export type SignInProps = z.infer<typeof signInSchema>;
