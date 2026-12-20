import type { CreditSource } from "../entitlements/types";

export type ShoppingRecommendation = {
  category: string;
  title: string;
  reason: string;
  retailer: "IKEA" | "Home Depot" | "Amazon";
  url: string;
};

// US listings from SocialCrawl search results, curated for each pilot style.
const bathroomRecommendations = {
  Japandi: [
    {
      category: "Vanity",
      title: "ÄNGSJÖN / ORRSJÖN vanity in oak effect",
      reason: "Light oak brings warmth to a quiet, neutral bathroom. The drawers keep the counter clear.",
      retailer: "IKEA",
      url: "https://www.ikea.com/us/en/p/aengsjoen-orrsjoen-bathroom-vanity-w-drawers-and-sink-oak-effect-s59629664/",
    },
    {
      category: "Tile",
      title: "Corso Italia Alpe limestone-look porcelain tile",
      reason: "The matte beige finish adds a stone texture that pairs with pale wood and warm whites.",
      retailer: "Home Depot",
      url: "https://www.homedepot.com/p/Corso-Italia-Alpe-Limestone-Beige-Matte-12-in-x-24-in-Stone-Look-Porcelain-Floor-and-Wall-Tile-15-50-sq-ft-Case-610010005352/324815410",
    },
    {
      category: "Faucet",
      title: "Moen Idora faucet in Mediterranean bronze",
      reason: "A warm bronze finish gives the sink a little contrast without a bright shine.",
      retailer: "Amazon",
      url: "https://www.amazon.com/dp/B079LBZB6F",
    },
    {
      category: "Mirror and lighting",
      title: "FAXÄLVEN lighted mirror cabinet in oak effect",
      reason: "A matching wood finish ties the mirror to the vanity and adds storage above the sink.",
      retailer: "IKEA",
      url: "https://www.ikea.com/us/en/p/faxaelven-mirror-cabinet-w-built-in-lighting-oak-effect-s39516823/",
    },
  ],
  Modern: [
    {
      category: "Vanity",
      title: "ÄNGSJÖN / LERSJÖN vanity in brown oak effect",
      reason: "A dark wood finish and flat drawers create strong lines against pale walls.",
      retailer: "IKEA",
      url: "https://www.ikea.com/us/en/p/aengsjoen-lersjoen-bathroom-vanity-w-drawers-and-sink-brown-oak-effect-black-marble-effect-s99629539/",
    },
    {
      category: "Tile",
      title: "MSI Cementino Gray matte porcelain tile",
      reason: "Large gray tiles keep the pattern simple alongside black fixtures.",
      retailer: "Home Depot",
      url: "https://www.homedepot.com/p/MSI-Cementino-Gray-24-in-x-48-in-Matte-Porcelain-Floor-and-Wall-Tile-16-sq-ft-Case-NHDCEMGRA2448C/333909970",
    },
    {
      category: "Faucet",
      title: "Hurran two-handle faucet in matte black",
      reason: "Matte black picks up the finish of a dark shower frame or mirror trim.",
      retailer: "Amazon",
      url: "https://www.amazon.com/dp/B0B2LKJ8C9",
    },
    {
      category: "Lighting",
      title: "KABOMBA dimmable wall light in matte black",
      reason: "The slim fitting repeats the black accents without adding another finish.",
      retailer: "IKEA",
      url: "https://www.ikea.com/us/en/p/kabomba-led-wall-lamp-dimmable-matte-black-10489820/",
    },
  ],
} satisfies Record<"Japandi" | "Modern", ShoppingRecommendation[]>;

export function getShoppingRecommendations({
  creditSource,
  roomType,
  style,
}: {
  creditSource: CreditSource | null;
  roomType: string;
  style: string;
}): readonly ShoppingRecommendation[] {
  if (creditSource !== "subscription" && creditSource !== "credit_pack") return [];
  if (roomType !== "Bathroom" || (style !== "Japandi" && style !== "Modern")) return [];
  return bathroomRecommendations[style];
}
