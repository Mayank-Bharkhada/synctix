// AUTH SERVICE FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// BCRYPT
import bcrypt from "bcrypt";

// UTILS
import { generateToken, verifyToken } from "@/services/auth/shared/utils/jwt.utils";

// SERVICES
import UserService from "@/services/auth/modules/users/service.users";

// TYPES
import { IUser } from "./types.auth";

/*----------------------------------
- SERVICE
----------------------------------*/

export default class AuthService {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  // Validate credentials and return user + signed JWT, or null if invalid
  async signIn(
    email: string,
    password: string
  ): Promise<{ user: IUser; token: string } | null> {
    const user = await this.userService.findByEmailForAuth(email);
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    const token = generateToken(user);
    return { user, token };
  }
}
