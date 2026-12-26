export interface JarTareEntry {
  id: string;
  brand: "Ball / Kerr" | "Kilner" | "IKEA KORKEN" | "Weck" | "Standard Grocery";
  name: string;
  volumeLabel: string;
  tareGrams: number;
  notes: string;
}

export const JAR_TARE_WEIGHTS: JarTareEntry[] = [
  {
    id: "ball-pint-reg",
    brand: "Ball / Kerr",
    name: "Pint (16 oz) Regular Mouth",
    volumeLabel: "473 mL / 16 oz",
    tareGrams: 255,
    notes: "Empty glass jar only (no lid or band).",
  },
  {
    id: "ball-pint-wide",
    brand: "Ball / Kerr",
    name: "Pint (16 oz) Wide Mouth",
    volumeLabel: "473 mL / 16 oz",
    tareGrams: 270,
    notes: "Empty glass jar only (no lid or band).",
  },
  {
    id: "ball-quart-reg",
    brand: "Ball / Kerr",
    name: "Quart (32 oz) Regular Mouth",
    volumeLabel: "946 mL / 32 oz",
    tareGrams: 430,
    notes: "Classic 1-quart Mason jar, glass only.",
  },
  {
    id: "ball-quart-wide",
    brand: "Ball / Kerr",
    name: "Quart (32 oz) Wide Mouth",
    volumeLabel: "946 mL / 32 oz",
    tareGrams: 460,
    notes: "Most popular fermentation jar; glass only.",
  },
  {
    id: "ball-half-gal-wide",
    brand: "Ball / Kerr",
    name: "Half-Gallon (64 oz) Wide Mouth",
    volumeLabel: "1.9 L / 64 oz",
    tareGrams: 780,
    notes: "Ideal for large sauerkraut or pickle batches.",
  },
  {
    id: "kilner-05l",
    brand: "Kilner",
    name: "Kilner 0.5 L Clip-Top",
    volumeLabel: "500 mL",
    tareGrams: 530,
    notes: "Includes attached wire bail & glass lid.",
  },
  {
    id: "kilner-1l",
    brand: "Kilner",
    name: "Kilner 1.0 L Clip-Top",
    volumeLabel: "1,000 mL",
    tareGrams: 760,
    notes: "Includes attached wire bail & glass lid.",
  },
  {
    id: "kilner-15l",
    brand: "Kilner",
    name: "Kilner 1.5 L Clip-Top",
    volumeLabel: "1,500 mL",
    tareGrams: 940,
    notes: "Includes attached wire bail & glass lid.",
  },
  {
    id: "kilner-2l",
    brand: "Kilner",
    name: "Kilner 2.0 L Clip-Top",
    volumeLabel: "2,000 mL",
    tareGrams: 1100,
    notes: "Includes attached wire bail & glass lid.",
  },
  {
    id: "ikea-korken-05l",
    brand: "IKEA KORKEN",
    name: "IKEA KORKEN 0.5 L",
    volumeLabel: "500 mL",
    tareGrams: 470,
    notes: "Includes hinged glass lid & metal wire.",
  },
  {
    id: "ikea-korken-1l",
    brand: "IKEA KORKEN",
    name: "IKEA KORKEN 1.0 L",
    volumeLabel: "1,000 mL",
    tareGrams: 680,
    notes: "Includes hinged glass lid & metal wire.",
  },
  {
    id: "ikea-korken-18l",
    brand: "IKEA KORKEN",
    name: "IKEA KORKEN 1.8 L",
    volumeLabel: "1,800 mL",
    tareGrams: 960,
    notes: "Includes hinged glass lid & metal wire.",
  },
  {
    id: "weck-742",
    brand: "Weck",
    name: "Weck 742 Mold Jar (580 mL)",
    volumeLabel: "580 mL",
    tareGrams: 325,
    notes: "Glass body only (add ~110 g if lid is on).",
  },
  {
    id: "weck-743",
    brand: "Weck",
    name: "Weck 743 Mold Jar (850 mL)",
    volumeLabel: "850 mL",
    tareGrams: 415,
    notes: "Glass body only (add ~110 g if lid is on).",
  },
  {
    id: "weck-744",
    brand: "Weck",
    name: "Weck 744 Tulip Jar (1,062 mL)",
    volumeLabel: "1,062 mL",
    tareGrams: 485,
    notes: "Glass body only (add ~110 g if lid is on).",
  },
  {
    id: "grocery-720ml",
    brand: "Standard Grocery",
    name: "Recycled 720 mL Pickle / Pasta Jar",
    volumeLabel: "720 mL / 24 oz",
    tareGrams: 310,
    notes: "Typical European/US twist-off glass jar, no lid.",
  },
];
