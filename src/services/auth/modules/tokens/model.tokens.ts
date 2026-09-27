// TOKENS MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema } from "mongoose";

// CONNECTIONS
import { connections } from "@/shared/constants/db.constant";

// TYPES
import { ITokenData } from "./types.tokens";

/*----------------------------------
- SCHEMA
----------------------------------*/

const TokenSchema = new Schema<ITokenData>(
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

export const TokenModel = connections["auth"].model<ITokenData>("Token", TokenSchema);
