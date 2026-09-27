// JWT UTILS FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// JSONWEBTOKEN
import jwt, { JwtPayload } from "jsonwebtoken";

// CONFIG
import envConfigs from "@/configs/env.config";

// TYPES
import { IUser } from "@/services/auth/types.auth";

/*----------------------------------
- TYPES
----------------------------------*/

export interface AuthJwtPayload extends JwtPayload {
  id: string;       // user ID
  tenantId: string; // tenant ID
}

/*----------------------------------
- UTILS
----------------------------------*/

// Sign a JWT containing user ID and role, expires in 24h
export const generateToken = (user: IUser): string => {
  return jwt.sign(
    {
      id: user._id.toString(),
      role: user.role._id,
    },
    envConfigs.auth.jwtSecretKey,
    { expiresIn: "24h" }
  );
};

// Verify token and cast to strongly-typed payload
export const verifyToken = (token: string): AuthJwtPayload => {
  const decoded = jwt.verify(token, envConfigs.auth.jwtSecretKey);
  return decoded as AuthJwtPayload;
};
