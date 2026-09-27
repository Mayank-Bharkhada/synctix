// PROVIDER SEED FILE

/*----------------------------------
- IMPORTS
----------------------------------*/

// MODELS
import { ProviderModel } from "@/modules/providers/model.providers";

// UTILS
import { Logger } from "@/shared/utils/logger.util";

// TYPES
import { IProvider } from "@/modules/providers/types.providers";

/*----------------------------------
- SEED
----------------------------------*/

const seedProvider = async () => {
  try {
    const providers: Partial<IProvider>[] = [
      {
        name: "vividseats",
        description: "Vivid Seats – an online ticket marketplace for concerts, sports, theater, and live events.",
        apiBaseUrl: "https://partners.vividseats.com",
      },
    ];

    for (const p of providers) {
      const exists = await ProviderModel.findOne({ name: p.name });
      if (!exists) {
        await ProviderModel.create(p);
        Logger.info("Provider created.", p);
      }
    }
  } catch (error) {
    Logger.error("❌ Error seeding default providers:", error);
  }
};

export default seedProvider;
