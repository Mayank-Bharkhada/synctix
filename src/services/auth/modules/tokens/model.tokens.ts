// TOKENS MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema } from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { IToken } from "./types.tokens";

/*----------------------------------
- SCHEMA
----------------------------------*/

const TokenSchema = new Schema<IToken>(
  {
    name: { type: String, required: true },
    providerDBId: { type: Schema.Types.ObjectId, ref: "Provider", required: true },
    value: { type: String, required: true },
  },
  { timestamps: true }
);

/*----------------------------------
- MODEL
----------------------------------*/

export const TokenModel = connections["auth"].model<IToken>("Token", TokenSchema);
