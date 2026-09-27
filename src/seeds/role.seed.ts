// ROLE SEED FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODEL
import RoleModel from "@/services/auth/modules/roles/model.role";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

// TYPES
import { IRole } from "@/services/auth/shared/types/types.auth";

/*----------------------------------
- SEED
----------------------------------*/

const seedRoles = async () => {
  try {
    const roles: Pick<IRole, "type" | "description">[] = [
      { type: "owner", description: "Owner role with full permissions." },
      { type: "admin", description: "Administrator role with full permissions." },
      { type: "user", description: "Standard user role with limited permissions." },
    ];

    for (const r of roles) {
      const exists = await RoleModel.findOne({ type: r.type });
      if (!exists) {
        await RoleModel.create(r);
        Logger.info("role created.", r);
      }
    }
  } catch (error) {
    Logger.error("❌ Error seeding default roles:", error);
  }
};

export default seedRoles;
