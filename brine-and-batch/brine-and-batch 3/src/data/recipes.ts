export interface FermentRecipe {
  slug: string;
  name: string;
  shortName: string;
  presetSlug: string; // "" when no salt calculator applies
  category: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  jarSize: string;
  method: "total" | "brine";
  saltPct: number;
  vegGrams: number;
  waterMl: number;
  idealDaysMin: number;
  idealDaysMax: number;
  prepMinutes: number;
  baseIngredients: string[];
  aromatics: string[];
  steps: string[];
  proTip: string;
  hideSaltCalculator?: boolean;
  image?: string; // your own photo in /public, e.g. "/photos/kimchi.jpg"
}

export const FERMENT_RECIPES: FermentRecipe[] = [
  {
    slug: "bavarian-caraway-sauerkraut",
    name: "Classic Bavarian Caraway Sauerkraut",
    shortName: "Bavarian Caraway Kraut",
    presetSlug: "sauerkraut-salt-calculator",
    category: "Cabbage & Kraut",
    seoTitle: "Classic Bavarian Caraway Sauerkraut Recipe (2% Salt) | Brine & Batch",
    seoDescription:
      "Crisp, aromatic Bavarian sauerkraut with caraway seeds and juniper berries using exact 2% dry-salt math.",
    summary:
      "Old-world crunchy green cabbage kraut perfumed with toasted caraway and crushed juniper berries.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 2.0,
    vegGrams: 1000,
    waterMl: 0,
    idealDaysMin: 10,
    idealDaysMax: 21,
    prepMinutes: 20,
    baseIngredients: [
      "1,000 g green cabbage, cored and thinly shredded (about 1 medium head)",
      "20 g non-iodized fine sea salt (2% of cabbage weight)",
    ],
    aromatics: [
      "1.5 tsp whole caraway seeds",
      "5–6 juniper berries, lightly crushed",
      "1 dried bay leaf (optional)",
    ],
    steps: [
      "Weigh shredded cabbage in a large mixing bowl, then add 2% non-iodized salt by weight (20 g per 1,000 g cabbage).",
      "Massage firmly with clean hands for 6–10 minutes until the cabbage softens and pools plenty of natural brine at the bottom.",
      "Fold in the caraway seeds and crushed juniper berries, then pack tightly in layers into a clean 1 L jar, pressing out air pockets.",
      "Submerge beneath a fermentation weight with 3 cm headspace. Ferment at 18°C–20°C for 10–21 days, tasting from Day 10 before chilling.",
    ],
    proTip:
      "Save one whole outer cabbage leaf to fold neatly over the shredded kraut right under your glass weight—it stops tiny shreds from floating.",
  },
  {
    slug: "ruby-red-cabbage-apple-kraut",
    name: "Ruby Red Cabbage & Apple Kraut",
    shortName: "Red Cabbage & Apple Kraut",
    presetSlug: "sauerkraut-salt-calculator",
    category: "Cabbage & Kraut",
    seoTitle: "Ruby Red Cabbage & Apple Sauerkraut Recipe (2% Salt) | Brine & Batch",
    seoDescription:
      "Vibrant magenta fermented red cabbage with crisp tart apple and warm caraway, calculated by exact weight.",
    summary:
      "Electric-magenta kraut balanced with crisp Honeycrisp or Granny Smith apple and a hint of fennel.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 2.0,
    vegGrams: 1000,
    waterMl: 0,
    idealDaysMin: 7,
    idealDaysMax: 16,
    prepMinutes: 20,
    baseIngredients: [
      "800 g red cabbage, cored and finely shredded",
      "200 g crisp tart apple (Granny Smith or Honeycrisp), cored and thinly sliced",
      "20 g non-iodized fine sea salt (2% of combined cabbage + apple weight)",
    ],
    aromatics: [
      "1 tsp fennel seeds or caraway seeds",
      "10 g fresh ginger, finely grated (optional)",
    ],
    steps: [
      "Toss the shredded red cabbage and sliced apple together in a large bowl and verify total weight (1,000 g).",
      "Sprinkle 2% salt over the mix and massage for 5–8 minutes until glossy and juicy (red cabbage is slightly drier than green, so let it rest 10 minutes if needed).",
      "Stir in fennel seeds and ginger, then pack firmly into a 1 L jar so the ruby brine rises completely above the solids.",
      "Weight down and ferment 7–14 days at room temperature. Because apple adds natural sugars, start tasting around Day 7.",
    ],
    proTip:
      "Red cabbage turns brighter neon-pink as lactic acid builds—move it to the fridge as soon as the apple still has a gentle crisp bite.",
  },
  {
    slug: "deli-garlic-half-sour-dill-pickles",
    name: "Deli-Style Garlicky Half-Sour Dill Pickles",
    shortName: "Garlicky Dill Pickles",
    presetSlug: "dill-pickle-brine-calculator",
    category: "Pickles & Crunchy",
    seoTitle: "Deli-Style Fermented Garlic Dill Pickles Recipe (3.5% Brine) | Brine & Batch",
    seoDescription:
      "Snappy New York deli half-sour and full-sour lacto-fermented dill pickles with exact 3.5% total-weight salt math.",
    summary:
      "Crisp, bright, garlicky lacto-fermented Kirby cucumbers with zero vinegar—ready as half-sours in 4 days.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 3.5,
    vegGrams: 600,
    waterMl: 500,
    idealDaysMin: 4,
    idealDaysMax: 10,
    prepMinutes: 15,
    baseIngredients: [
      "600 g small firm pickling cucumbers (Kirby), blossom ends trimmed",
      "500 mL filtered or dechlorinated water (enough to cover)",
      "38.5 g non-iodized sea salt (3.5% of total 1,100 g weight)",
    ],
    aromatics: [
      "4 cloves garlic, lightly smashed",
      "2–3 fresh dill heads or a generous bunch of dill fronds",
      "1 tsp black peppercorns + 1 tsp yellow mustard seeds",
      "1 bay leaf, oak leaf, or grape leaf (for crunch-preserving tannins)",
    ],
    steps: [
      "Soak whole cucumbers in ice water for 30 minutes before packing, then trim 2 mm off the blossom end of every cucumber.",
      "Place garlic, dill, spices, and your tannin leaf at the bottom of a 1 L jar, then pack cucumbers snugly upright.",
      "Tare the jar, pour in filtered water to cover, and calculate 3.5% salt based on the combined weight of cucumbers + water.",
      "Dissolve the salt in a portion of the brine, pour back in, weight everything under the surface, and ferment 4–5 days for half-sours or 7–10 days for full-sours.",
    ],
    proTip:
      "Never skip trimming the blossom end—that tiny spot holds pectinase enzymes that turn crisp pickles mushy.",
  },
  {
    slug: "mango-habanero-fermented-hot-sauce",
    name: "Mango Habanero Fermented Hot Sauce",
    shortName: "Mango Habanero Hot Sauce",
    presetSlug: "fermented-hot-sauce-brine-calculator",
    category: "Hot Sauces & Chilies",
    seoTitle: "Mango Habanero Fermented Hot Sauce Recipe (3% Brine) | Brine & Batch",
    seoDescription:
      "Fruity, fiery lacto-fermented mango habanero hot sauce with exact 3% equilibrium brine math.",
    summary:
      "Tropical, bright, and seriously spicy fermented chili sauce that balances habanero heat with ripe mango and garlic.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 3.0,
    vegGrams: 450,
    waterMl: 450,
    idealDaysMin: 7,
    idealDaysMax: 14,
    prepMinutes: 15,
    baseIngredients: [
      "150 g fresh habanero peppers, stemmed and halved (remove some seeds for milder heat)",
      "150 g ripe mango chunks (firm-ripe works best)",
      "100 g yellow onion or sweet bell pepper, roughly chopped",
      "50 g peeled garlic cloves (about 1 small head)",
      "450 mL filtered water + 27 g non-iodized salt (3% total weight)",
    ],
    aromatics: [
      "1/2 tsp whole black peppercorns",
      "2–3 tbsp apple cider vinegar (added AFTER fermenting, when blending)",
    ],
    steps: [
      "Wear gloves! Stem and halve the habaneros, then pack them with mango, onion, and garlic into a clean 1 L jar.",
      "Cover with filtered water, weigh produce + water together, and dissolve 3% non-iodized salt into the liquid.",
      "Submerge beneath a glass weight (trap stray seeds with a piece of onion) and ferment 7–14 days until tangy and aromatic.",
      "Strain the solids (reserving the brine), blend smooth with reserved brine a tablespoon at a time plus 2–3 tbsp apple cider vinegar, then bottle and refrigerate.",
    ],
    proTip:
      "Mango ferments dry (bacteria eat the fruit sugar)—if you want a sweeter tropical finish, blend in 50 g of fresh mango right before bottling and keep refrigerated.",
  },
  {
    slug: "smoky-garlic-jalapeno-verde-hot-sauce",
    name: "Smoky Garlic & Jalapeño Verde Hot Sauce",
    shortName: "Jalapeño Verde Hot Sauce",
    presetSlug: "fermented-hot-sauce-brine-calculator",
    category: "Hot Sauces & Chilies",
    seoTitle: "Fermented Jalapeño Verde Hot Sauce Recipe (3% Brine) | Brine & Batch",
    seoDescription:
      "Vibrant green lacto-fermented jalapeño, tomatillo, and garlic hot sauce with exact 3% brine math.",
    summary:
      "Everyday taco-table green hot sauce loaded with bright jalapeño, roasted-style garlic depth, and fresh cilantro.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 3.0,
    vegGrams: 400,
    waterMl: 400,
    idealDaysMin: 7,
    idealDaysMax: 14,
    prepMinutes: 15,
    baseIngredients: [
      "250 g fresh green jalapeños, stemmed and halved (add 1–2 serranos for extra kick)",
      "100 g husked tomatillos or green bell pepper, quartered",
      "50 g white onion + 4 peeled garlic cloves",
      "400 mL filtered water + 24 g non-iodized salt (3% total weight)",
    ],
    aromatics: [
      "1/2 tsp cumin seeds",
      "Small handful fresh cilantro + juice of 1 lime (blended in AFTER fermenting)",
    ],
    steps: [
      "Pack halved jalapeños, tomatillos, onion, garlic, and cumin seeds into a clean jar.",
      "Cover with filtered water and mix in 3% non-iodized salt based on total produce + water weight.",
      "Hold everything beneath the brine with a weight and ferment 7–14 days at room temperature.",
      "Strain (saving the brine), then blend smooth with fresh cilantro, lime juice, and enough reserved brine to reach a pourable salsa-verde texture.",
    ],
    proTip:
      "Blending fresh cilantro at the very end keeps the sauce vibrant emerald green instead of muddy olive.",
  },
  {
    slug: "ginger-garlic-fermented-carrots",
    name: "Ginger-Garlic Fermented Carrot Sticks",
    shortName: "Ginger-Garlic Carrots",
    presetSlug: "fermented-carrots-brine-calculator",
    category: "Pickles & Crunchy",
    seoTitle: "Ginger-Garlic Fermented Carrots Recipe (2.5% Brine) | Brine & Batch",
    seoDescription:
      "Snappy, zesty lacto-fermented carrot sticks with fresh ginger and garlic using exact 2.5% total-weight salt math.",
    summary:
      "Ultra-crunchy, lightly tangy snacking carrot sticks infused with bright fresh ginger and savory garlic.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 2.5,
    vegGrams: 500,
    waterMl: 450,
    idealDaysMin: 5,
    idealDaysMax: 10,
    prepMinutes: 15,
    baseIngredients: [
      "500 g firm carrots, scrubbed (or peeled) and cut into batons",
      "450 mL filtered water",
      "23.8 g non-iodized sea salt (2.5% of 950 g total weight)",
    ],
    aromatics: [
      "20 g fresh ginger, thinly sliced into coins",
      "3 cloves garlic, lightly smashed",
      "1 tsp coriander seeds or 1/2 tsp red chili flakes (optional)",
    ],
    steps: [
      "Cut carrots into sticks just shy of your jar's shoulder so they stand upright below the brine line.",
      "Drop ginger coins, garlic, and coriander seeds into the bottom of the jar, then wedge the carrot sticks in tightly.",
      "Cover with filtered water, dissolve 2.5% salt by total weight (carrots + water), and place a weight on top.",
      "Ferment 5–10 days at room temperature. Start snacking at Day 5 and refrigerate once they hit your favorite tang.",
    ],
    proTip:
      "Wedge the carrot sticks tightly enough that they stay put even if you tilt the jar—that keeps them naturally submerged.",
  },
  {
    slug: "chicago-spicy-fermented-giardiniera",
    name: "Chicago-Style Spicy Fermented Giardiniera",
    shortName: "Spicy Giardiniera",
    presetSlug: "giardiniera-brine-calculator",
    category: "Pickles & Crunchy",
    seoTitle: "Chicago-Style Fermented Giardiniera Recipe (3% Brine) | Brine & Batch",
    seoDescription:
      "Authentic crunchy lacto-fermented giardiniera with cauliflower, carrots, celery, and serranos using 3% salt math.",
    summary:
      "Bold, sandwich-ready mixed-vegetable ferment packed with crunch—fermented in pure brine, then optionally dressed in olive oil.",
    jarSize: "1.5 L jar (or two 750 mL jars)",
    method: "total",
    saltPct: 3.0,
    vegGrams: 700,
    waterMl: 500,
    idealDaysMin: 6,
    idealDaysMax: 14,
    prepMinutes: 20,
    baseIngredients: [
      "250 g cauliflower, broken into small bite-sized florets",
      "150 g carrots, diced or thinly coined",
      "150 g celery, sliced",
      "150 g bell pepper + serrano or jalapeño peppers, chopped",
      "500 mL filtered water + 36 g non-iodized salt (3% total weight)",
    ],
    aromatics: [
      "4 cloves garlic, sliced",
      "1 tsp black peppercorns + 1 tsp dried oregano",
      "1/2 tsp red pepper flakes + 1 bay leaf",
    ],
    steps: [
      "Chop all vegetables into uniform bite-sized pieces so dense carrots and cauliflower ferment evenly.",
      "Pack the mixed vegetables with garlic, peppercorns, oregano, chili flakes, and bay leaf into clean jars.",
      "Cover with filtered water, dissolve 3% salt by total weight (veg + water), and hold under a glass weight.",
      "Ferment 6–12 days at room temperature. Store in brine in the fridge—drain a bowlful and toss with extra virgin olive oil right before serving.",
    ],
    proTip:
      "Never add olive oil before fermentation—always ferment in clean salt brine first, then pack portions in olive oil in the refrigerator.",
  },
  {
    slug: "taqueria-pink-fermented-red-onions",
    name: "Taqueria-Style Pink Fermented Red Onions",
    shortName: "Pink Red Onions",
    presetSlug: "fermented-red-onions-brine-calculator",
    category: "Quick Ferments",
    seoTitle: "Fermented Red Onions Recipe (2.5% Brine, No Vinegar) | Brine & Batch",
    seoDescription:
      "Electric-pink, crisp lacto-fermented red onions with bay leaf and peppercorns using exact 2.5% brine math.",
    summary:
      "Bright magenta, crisp probiotic red onions that upgrade tacos, grain bowls, and sandwiches in just 4–7 days.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 2.5,
    vegGrams: 450,
    waterMl: 400,
    idealDaysMin: 4,
    idealDaysMax: 8,
    prepMinutes: 10,
    baseIngredients: [
      "450 g red onions (about 2–3 medium), sliced pole-to-pole",
      "400 mL filtered water",
      "21.3 g non-iodized sea salt (2.5% of 850 g total weight)",
    ],
    aromatics: [
      "1 bay leaf + 1 tsp black peppercorns",
      "1 strip fresh orange or lime zest (optional, no white pith)",
      "1/2 tsp Mexican oregano",
    ],
    steps: [
      "Halve peeled red onions through the root and slice pole-to-pole (vertically) into 3 mm strips so they stay crunchy.",
      "Pack tightly into a clean jar with bay leaf, peppercorns, oregano, and citrus zest.",
      "Cover with filtered water, dissolve 2.5% salt by total weight, and submerge beneath a glass weight.",
      "Ferment 4–7 days at room temperature until the brine turns neon pink and the raw onion bite mellows, then chill.",
    ],
    proTip:
      "Slicing vertically (pole-to-pole) rather than into horizontal rings keeps the cell walls intact for noticeably better crunch.",
  },
  {
    slug: "napa-cabbage-mak-kimchi",
    name: "Traditional Napa Cabbage Mak-Kimchi",
    shortName: "Napa Mak-Kimchi",
    presetSlug: "kimchi-salt-ratio-calculator",
    category: "Cabbage & Kraut",
    seoTitle: "Equilibrium-Salted Napa Cabbage Kimchi Recipe (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Repeatable, waste-free chopped Napa cabbage kimchi using exact 2.5% equilibrium salting and gochugaru paste.",
    summary:
      "Punchy, umami-packed chopped Napa kimchi using precision equilibrium salting—no rinsing, no guesswork.",
    jarSize: "1.5 L jar (or two 750 mL jars)",
    method: "total",
    saltPct: 2.5,
    vegGrams: 1000,
    waterMl: 0,
    idealDaysMin: 3,
    idealDaysMax: 7,
    prepMinutes: 30,
    baseIngredients: [
      "800 g Napa cabbage, cut into 4 cm bite-sized squares",
      "120 g daikon radish or carrot, julienned",
      "80 g scallions, cut into 3 cm lengths",
      "20–25 g non-iodized salt (2% if using fish sauce, 2.5% if vegan)",
    ],
    aromatics: [
      "3–4 tbsp Korean gochugaru (coarse red pepper flakes)",
      "4 cloves garlic + 15 g fresh ginger, finely minced",
      "1.5 tbsp fish sauce (or soy sauce/miso for vegan)",
    ],
    steps: [
      "Toss chopped Napa cabbage with your weighed salt in a large bowl and let rest 45–60 minutes, tossing every 15 minutes until pliable and juicy.",
      "Whisk gochugaru, minced garlic, ginger, and fish sauce (plus 2 tbsp of the cabbage liquid) into a thick red paste.",
      "Massage the paste thoroughly into the cabbage, radish, and scallions (wear gloves!), keeping all the natural brine in the bowl.",
      "Pack tightly into jars leaving 4 cm of headspace (kimchi bubbles vigorously!). Ferment 2–5 days at room temp, burping daily, then refrigerate.",
    ],
    proTip:
      "Always set your kimchi jar inside a small bowl on the counter during Days 1–4—active kimchi loves to bubble over.",
  },
  {
    slug: "garlic-chili-fermented-salsa",
    name: "Garlic & Chili Fermented Salsa",
    shortName: "Fermented Tomato Salsa",
    presetSlug: "fermented-salsa-salt-calculator",
    category: "Quick Ferments",
    seoTitle: "Lacto-Fermented Tomato Salsa Recipe (2% Dry-Salt) | Brine & Batch",
    seoDescription:
      "Bright, lightly fizzy probiotic tomato salsa with jalapeño, garlic, and cilantro using exact 2% dry-salt math.",
    summary:
      "Fresh pico-style salsa turned vibrant, savory, and lightly effervescent in just 2–4 days on the counter.",
    jarSize: "1 L (1 qt) wide-mouth jar",
    method: "total",
    saltPct: 2.0,
    vegGrams: 800,
    waterMl: 0,
    idealDaysMin: 2,
    idealDaysMax: 4,
    prepMinutes: 15,
    baseIngredients: [
      "600 g ripe Roma or plum tomatoes, seeded and diced",
      "120 g white or red onion, finely diced",
      "50 g jalapeño or serrano peppers, finely diced",
      "30 g garlic + fresh cilantro, minced",
      "16 g non-iodized fine sea salt (2% of 800 g total weight)",
    ],
    aromatics: [
      "1/2 tsp ground cumin",
      "Juice of 1 fresh lime (stirred in right before fermenting or serving)",
    ],
    steps: [
      "Dice tomatoes, onion, peppers, garlic, and cilantro into a mixing bowl and confirm total weight (800 g).",
      "Stir in 2% non-iodized salt (16 g), cumin, and lime juice—tomatoes will release plenty of juice within minutes.",
      "Pack into a clean 1 L jar leaving at least 4 cm of headspace and press down gently so liquid covers the solids.",
      "Ferment 2–4 days at room temperature, burping daily. As soon as it tastes bright and lightly fizzy, move immediately to the fridge.",
    ],
    proTip:
      "Roma/plum tomatoes have less watery pulp than beefsteak tomatoes, giving you a thicker, scoopable fermented salsa.",
  },
  {
    slug: "honey-fermented-garlic",
    name: "Honey-Fermented Garlic",
    shortName: "Honey Garlic",
    presetSlug: "fermented-garlic-brine-calculator",
    category: "Specialty Ferments",
    seoTitle: "Honey-Fermented Garlic Recipe & Safety Guide | Brine & Batch",
    seoDescription:
      "Make sweet, savory, immune-boosting raw honey fermented garlic cloves safely at home with pH tips and daily flip schedule.",
    summary:
      "Whole peeled garlic cloves submerged in raw unpasteurized honey—turns into rich, glossy garlic-infused honey syrup and mellow cloves.",
    jarSize: "500 mL (1 pint) wide-mouth jar",
    method: "total",
    saltPct: 0,
    vegGrams: 200,
    waterMl: 0,
    idealDaysMin: 14,
    idealDaysMax: 30,
    prepMinutes: 15,
    baseIngredients: [
      "200 g peeled whole fresh garlic cloves (lightly bruised with the flat of a knife)",
      "300–350 g raw, unpasteurized honey (enough to completely cover the cloves)",
    ],
    aromatics: [
      "Optional: 1–2 fresh chili peppers or a sprig of thyme",
      "Optional: 1 tbsp raw apple cider vinegar if you want to guarantee pH < 4.6 immediately",
    ],
    steps: [
      "Peel garlic cloves and lightly crush each just enough to crack the skin and release juices (don't smash flat).",
      "Fill a clean jar roughly two-thirds full with garlic, then pour raw unpasteurized honey over until completely covered, leaving 3 cm headspace.",
      "Loosely cap (or burp daily) and flip the jar upside down once a day for the first 2 weeks so floating cloves stay coated in honey.",
      "The honey will thin out and bubble actively in Week 1. Enjoy after 2–4 weeks—it keeps at room temperature and deepens in flavor for over a year.",
    ],
    proTip:
      "Always use RAW, unpasteurized honey—pasteurized honey lacks the wild yeasts and microbes needed to start fermentation. If you're worried about botulism, check with a pH strip (target below 4.6) or stir in 1 tbsp apple cider vinegar.",
    hideSaltCalculator: true,
  },
  {
    slug: "ginger-bug-starter",
    name: "Wild Ginger Bug Starter (For Homemade Soda)",
    shortName: "Ginger Bug Starter",
    presetSlug: "",
    category: "Specialty Ferments",
    seoTitle: "Wild Ginger Bug Starter Recipe (Exact Gram Ratios) | Brine & Batch",
    seoDescription:
      "Start a bubbly, wild-fermented ginger bug in 5 days using exact gram ratios for homemade probiotic ginger beer and sodas.",
    summary:
      "A lively, wild-yeast and lactic-acid starter culture made from organic ginger, sugar, and water—powers naturally carbonated ginger beer.",
    jarSize: "500 mL – 1 L glass jar",
    method: "total",
    saltPct: 0,
    vegGrams: 25,
    waterMl: 500,
    idealDaysMin: 4,
    idealDaysMax: 7,
    prepMinutes: 10,
    baseIngredients: [
      "500 mL filtered, non-chlorinated water",
      "Day 1: 25 g finely chopped organic ginger (skin ON) + 25 g white or cane sugar",
      "Days 2–5 daily feeding: 15 g chopped organic ginger + 15 g sugar per day",
    ],
    aromatics: [
      "None needed for the starter—keep it pure ginger, sugar, and water.",
    ],
    steps: [
      "Combine 500 mL filtered water, 25 g finely chopped unpeeled organic ginger, and 25 g sugar in a clean jar. Stir well.",
      "Cover loosely with a breathable cloth secured by a rubber band (or a loosely set lid) and leave at 20°C–24°C.",
      "Every 24 hours for 4–5 days, stir in 15 g fresh chopped organic ginger and 15 g sugar.",
      "Once the surface fizzes audibly and foams when stirred (usually Days 4–6), strain 60–80 mL of bug per 1 L of sweetened tea or ginger infusion to bottle-carbonate homemade soda.",
    ],
    proTip:
      "Organic ginger is essential—conventional ginger is often irradiated to prevent sprouting, which kills the wild yeasts on the skin.",
    hideSaltCalculator: true,
  }
];

export function getRecipeBySlug(slug: string): FermentRecipe | undefined {
  return FERMENT_RECIPES.find((r) => r.slug === slug);
}

export function getRecipesForPreset(presetSlug: string): FermentRecipe[] {
  return FERMENT_RECIPES.filter((r) => r.presetSlug === presetSlug);
}
