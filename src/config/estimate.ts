export type VehicleType = {
  slug: string;
  label: string;
  /** Short, neutral descriptor — no size/pricing claims. */
  hint: string;
};

/**
 * Vehicle size/category options for the estimate flow. Structural
 * categories only, not a confirmed list — adjust freely.
 */
export const vehicleTypes: VehicleType[] = [
  { slug: "sedan-coupe", label: "Sedan / Coupe", hint: "Standard passenger car" },
  { slug: "suv-crossover", label: "SUV / Crossover", hint: "Mid-size and up" },
  { slug: "truck", label: "Truck", hint: "Pickup, any cab size" },
  { slug: "van-large", label: "Van / Large SUV", hint: "Extended or 3-row" },
];
