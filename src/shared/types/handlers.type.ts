// HANDLERS TYPE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// EXPRESS
import { Request } from "express";

// TYPES
import { IUser } from "@/services/auth/types.auth";

/*----------------------------------
- TYPES
----------------------------------*/

// Unified JSON response shape for all endpoints
export type ResponseType<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
  error?: {
    code: string;
    details?: unknown;
  };
  timestamp: string;
};

// Extends Express Request to carry the authenticated user (partial — not all fields required)
export type AuthenticatedReuest = Request & {
  user: Partial<IUser>;
};
