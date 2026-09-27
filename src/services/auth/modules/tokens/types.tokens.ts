// TOKENS TYPES FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Document, Types } from "mongoose";

// TYPES
import { IProvider } from "@/modules/providers/types.providers";

/*----------------------------------
- TYPES
----------------------------------*/

export type IToken = Document<Types.ObjectId> & {
  name: string;
  providerDBId: Types.ObjectId | IProvider; // populated or raw ref
  value: string;
};
