// USER SEED FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// CONFIG
import envConfigs from "@/configs/env.config";

// MODELS
import RoleModel from "@/services/auth/modules/roles/model.role";
import UserModel from "@/services/auth/modules/users/model.users";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

/*----------------------------------
- SEED
----------------------------------*/

const seedUsers = async () => {
  try {
    const email = envConfigs.default.admin.email;
    const existing = await UserModel.findOne({ email });

    if (!existing) {
      // Ensure admin role exists before creating the user
      let adminRole = await RoleModel.findOne({ type: "admin" });
      if (!adminRole) {
        adminRole = await RoleModel.create({
          type: "admin",
          description: "Administrator role with full permissions.",
        });
      }

      await UserModel.create({
        email,
        password: envConfigs.default.admin.password,
        role: adminRole._id,
      });

      Logger.info("✅ Default admin user created.", { email });
    }
  } catch (error) {
    Logger.error("❌ Error seeding default user:", error);
  }
};

export default seedUsers;
