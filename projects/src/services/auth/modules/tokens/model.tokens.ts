// TOKENS MODEL FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MONGOOSE
import { Schema, model } from "mongoose";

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

export const TokenModel = model<IToken>("Token", TokenSchema);
