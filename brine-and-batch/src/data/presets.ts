export interface FermentFAQ {
  q: string;
  a: string;
}

export interface FermentPreset {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  defaultMethod: "total" | "brine";
  defaultSaltPct: number;
  defaultVegGrams: number;
  defaultWaterMl: number;
  idealDaysMin: number;
  idealDaysMax: number;
  quickTip: string;
  guideParagraphs: string[];
  faqs: FermentFAQ[];
}

export const FERMENT_PRESETS: FermentPreset[] = [
  {
    slug: "sauerkraut-salt-calculator",
    name: "Sauerkraut",
    shortName: "Sauerkraut",
    seoTitle: "Sauerkraut Salt Calculator (Exact 2% Ratio) | Brine & Batch",
    seoDescription:
      "Calculate exact grams of salt for crisp, safe homemade sauerkraut using the 2% total-weight dry-salting method.",
    h1: "Sauerkraut Salt Calculator",
    subtitle: "Exact 2% dry-salt ratio by cabbage weight—no guesswork, no mushy kraut.",
    defaultMethod: "total",
    defaultSaltPct: 2.0,
    defaultVegGrams: 1000,
    defaultWaterMl: 0,
    idealDaysMin: 7,
    idealDaysMax: 21,
    quickTip:
      "Massage salt into shredded cabbage for 5–10 minutes until it releases enough natural juice to submerge itself.",
    guideParagraphs: [
      "Traditional sauerkraut uses the dry-salting method: you weigh only your shredded cabbage (after coring) and multiply by 2% (0.02). For 1,000 g of cabbage, that is exactly 20 g of non-iodized sea salt or kosher salt.",
      "Avoid table salt with iodine or anti-caking agents, which can cloud the brine or inhibit lactic acid bacteria. Pack the salted cabbage firmly into a clean jar so its natural liquid rises above the solids, and hold everything down with a fermentation weight.",
      "At a typical room temperature of 20°C (68°F), sauerkraut turns pleasantly tangy in 7 to 14 days. Cooler rooms (16°C–18°C) produce a slower ferment and extra crunch over 3–4 weeks."
    ],
    faqs: [
      {
        q: "Do I need to add water to sauerkraut?",
        a: "Usually no. Fresh cabbage releases plenty of brine when massaged with 2% salt. If your cabbage is older or dry and isn't submerged after packing, top it up with a 2% salt-water brine (20 g salt per 1 liter of water)."
      },
      {
        q: "What if I use 2.5% instead of 2% salt?",
        a: "2.5% is completely safe and gives a slightly slower, crunchier ferment—especially helpful in warm summer kitchens above 23°C (74°F)."
      }
    ]
  },
  {
    slug: "dill-pickle-brine-calculator",
    name: "Dill Pickles",
    shortName: "Dill Pickles",
    seoTitle: "Fermented Dill Pickle Brine Calculator (3.5% Salt) | Brine & Batch",
    seoDescription:
      "Get the exact salt-to-water and total-weight brine ratio for crisp lacto-fermented dill pickles in metric or imperial.",
    h1: "Fermented Dill Pickle Brine Calculator",
    subtitle: "Dial in a 3.5% brine so your lacto-fermented cucumbers stay snappy.",
    defaultMethod: "total",
    defaultSaltPct: 3.5,
    defaultVegGrams: 600,
    defaultWaterMl: 500,
    idealDaysMin: 4,
    idealDaysMax: 10,
    quickTip:
      "Trim 2 mm off the blossom end of every cucumber and add a bay leaf, grape leaf, or oak leaf for tannins to prevent soft pickles.",
    guideParagraphs: [
      "Whole or spear cucumbers hold a lot of water, which dilutes your brine during fermentation. Using the Total Weight method—weighing both the cucumbers and the water that covers them—guarantees your equilibrium salinity stays right at 3% to 3.5%.",
      "Always choose small, firm pickling cucumbers (like Kirby) rather than waxed slicing cucumbers. Slice off the blossom end where enzymes concentrate that cause mushiness.",
      "Start taste-testing at Day 4 for half-sours and Days 7–10 for classic full-sour deli dills, then transfer to the refrigerator to slow fermentation."
    ],
    faqs: [
      {
        q: "Why did my pickle brine turn cloudy?",
        a: "Cloudy brine is completely normal in lacto-fermentation—it is a sign of healthy Lactobacillus bacteria and spent yeast settling at the bottom."
      },
      {
        q: "Should I use 3% or 5% salt for pickles?",
        a: "3%–3.5% (total weight) is the sweet spot for balanced flavor and crunch. A 5% brine-only solution roughly equals ~2.5%–3% total weight once diluted by the cucumbers."
      }
    ]
  },
  {
    slug: "kimchi-salt-ratio-calculator",
    name: "Kimchi",
    shortName: "Kimchi",
    seoTitle: "Kimchi Salt Ratio Calculator | Brine & Batch",
    seoDescription:
      "Calculate the right salt percentage for Napa cabbage kimchi based on weight and room temperature.",
    h1: "Kimchi Salt Ratio Calculator",
    subtitle: "Balanced 2%–2.5% base salinity accounting for fish sauce and paste.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 1000,
    defaultWaterMl: 0,
    idealDaysMin: 3,
    idealDaysMax: 7,
    quickTip:
      "If you add fish sauce, soy sauce, or saeujeot (salted shrimp), stick closer to 2% base salt so the finished kimchi isn't overly salty.",
    guideParagraphs: [
      "While traditional Korean mak-kimchi often salts Napa cabbage heavily and rinses it, modern precision fermenters increasingly use equilibrium salting (2% to 2.5% of total vegetable weight) for repeatable results without wasting salt.",
      "Once your cabbage softens and releases liquid, mix in gochugaru, garlic, ginger, and scallions, then pack tightly into jars leaving at least 3–4 cm of headspace because kimchi gets very active.",
      "Leave at room temperature for 2–5 days (burping daily if using a sealed lid), then move to the fridge where the flavor deepens for weeks."
    ],
    faqs: [
      {
        q: "How often should I burp my kimchi jar?",
        a: "Once a day for the first 3–5 days at room temperature. Always place the jar on a small plate to catch any bubbly overflow."
      },
      {
        q: "Can I make vegan kimchi with this calculator?",
        a: "Yes—use 2.5% salt by total weight and replace fish sauce with a splash of soy sauce or miso paste."
      }
    ]
  },
  {
    slug: "fermented-hot-sauce-brine-calculator",
    name: "Fermented Hot Sauce",
    shortName: "Hot Sauce",
    seoTitle: "Fermented Hot Sauce Brine Calculator (3% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for lacto-fermented chili pepper hot sauce using total weight or brine-only math.",
    h1: "Fermented Hot Sauce Brine Calculator",
    subtitle: "Exact 3% salt brine for vibrant, shelf-stable fermented chili sauces.",
    defaultMethod: "total",
    defaultSaltPct: 3.0,
    defaultVegGrams: 400,
    defaultWaterMl: 400,
    idealDaysMin: 7,
    idealDaysMax: 21,
    quickTip:
      "Strain the peppers before blending, then add the flavorful fermentation brine back one tablespoon at a time until you hit your ideal pour.",
    guideParagraphs: [
      "Chili peppers—especially sweet varieties, mango, or garlic additions—contain more natural sugars than cabbage. A 3% total-weight salt ratio keeps unwanted kahm yeast in check while letting lactic acid bacteria build deep complexity.",
      "Halve your peppers so brine penetrates inside the pods and prevents trapped air pockets. Keep everything submerged beneath a glass weight or a clean zip-top bag filled with extra 3% brine.",
      "After 1 to 3 weeks, blend the strained solids with a splash of reserved brine and (optionally) a little apple cider or white wine vinegar to brighten flavor and drop pH below 4.0."
    ],
    faqs: [
      {
        q: "What pH should fermented hot sauce be?",
        a: "A finished pH below 4.6 (ideally 3.4–4.0) keeps the sauce bright, tangy, and safe for long refrigerator storage."
      },
      {
        q: "How do I stop my hot sauce from separating?",
        a: "Blend in a tiny pinch (1/8 tsp per cup) of xanthan gum while the blender is running on low."
      }
    ]
  },
  {
    slug: "fermented-jalapeno-brine-calculator",
    name: "Fermented Jalapeños",
    shortName: "Jalapeños",
    seoTitle: "Fermented Jalapeños Brine Calculator | Brine & Batch",
    seoDescription:
      "Exact salt brine calculator for crunchy, tangy lacto-fermented jalapeño slices.",
    h1: "Fermented Jalapeños Brine Calculator",
    subtitle: "Crisp, tangy sandwich-ready jalapeño rings with a clean 3% brine.",
    defaultMethod: "total",
    defaultSaltPct: 3.0,
    defaultVegGrams: 350,
    defaultWaterMl: 350,
    idealDaysMin: 5,
    idealDaysMax: 14,
    quickTip:
      "Loose pepper seeds love to float to the surface—use a cabbage leaf or onion slice under your weight to trap stray seeds below the brine.",
    guideParagraphs: [
      "Lacto-fermented jalapeños develop a brighter, more complex tang than vinegar-pickled peppers while staying probiotic and crisp. Slice them into 3–5 mm rings and pack them snugly with a few cloves of smashed garlic.",
      "Weigh the jar empty, pack your sliced jalapeños and cover with filtered water, then multiply the combined weight of peppers plus water by 3% (0.03) for exact salt grams.",
      "They turn olive-green and zesty in 5 to 10 days at room temperature. Transfer to the fridge once the tang hits your preference."
    ],
    faqs: [
      {
        q: "Why did my garlic cloves turn blue-green?",
        a: "Totally harmless! Sulfur compounds in garlic react with acidic brine to form a natural blue-green pigment."
      },
      {
        q: "Can I reuse the leftover jalapeño brine?",
        a: "Yes—it makes an incredible spicy marinade for chicken, Bloody Mary mixer, or dressing base, though you should always mix fresh brine for a brand-new ferment."
      }
    ]
  }
];

export function getPresetBySlug(slug: string): FermentPreset | undefined {
  return FERMENT_PRESETS.find((p) => p.slug === slug);
}
