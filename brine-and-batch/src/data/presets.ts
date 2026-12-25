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
  },
  {
    slug: "fermented-carrots-brine-calculator",
    name: "Fermented Carrots",
    shortName: "Carrots",
    seoTitle: "Fermented Carrots Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for crunchy lacto-fermented carrot sticks with ginger, garlic, or dill.",
    h1: "Fermented Carrots Brine Calculator",
    subtitle: "Sweet, snappy fermented carrot sticks with a balanced 2.5% total-weight brine.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 500,
    defaultWaterMl: 450,
    idealDaysMin: 5,
    idealDaysMax: 12,
    quickTip:
      "Cut carrots into uniform sticks just shorter than your jar shoulder—packing them tightly upright naturally keeps them from floating.",
    guideParagraphs: [
      "Carrots are one of the most reliable beginner ferments because their dense structure stays crunchy for months. Because carrots are naturally sweet, a 2.5% to 3% total-weight salt ratio keeps fermentation steady without turning overly sour too fast.",
      "Peel organic carrots lightly (or scrub well) and pair them with sliced ginger, garlic cloves, dill fronds, or a pinch of coriander seeds.",
      "At 20°C (68°F), carrot sticks start bubbling by Day 2 and reach a bright, tangy snacking stage around Days 5 to 10."
    ],
    faqs: [
      {
        q: "Should I peel carrots before fermenting?",
        a: "Optional. Scrubbing organic carrots leaves more native lactic acid bacteria on the skin, though peeling gives a slightly cleaner flavor if the skins are bitter."
      },
      {
        q: "Why are my fermented carrots fizzy?",
        a: "Carbon dioxide produced during active fermentation gets trapped inside the dense carrot tissue—it's completely normal and fades slightly after chilling."
      }
    ]
  },
  {
    slug: "giardiniera-brine-calculator",
    name: "Fermented Giardiniera",
    shortName: "Giardiniera",
    seoTitle: "Fermented Giardiniera Brine Calculator (3% Salt) | Brine & Batch",
    seoDescription:
      "Exact salt brine calculator for Chicago-style or Italian lacto-fermented giardiniera (cauliflower, carrots, celery, peppers).",
    h1: "Fermented Giardiniera Brine Calculator",
    subtitle: "Exact 3% brine for crunchy mixed-vegetable giardiniera before oil packing.",
    defaultMethod: "total",
    defaultSaltPct: 3.0,
    defaultVegGrams: 700,
    defaultWaterMl: 500,
    idealDaysMin: 5,
    idealDaysMax: 14,
    quickTip:
      "Chop cauliflower, carrots, celery, and serranos into uniform bite-sized pieces so every vegetable ferments at the same pace.",
    guideParagraphs: [
      "True fermented giardiniera builds deep umami and crisp acidity before you ever touch olive oil or oregano. Using a 3% total-weight brine ensures dense vegetables like carrots and cauliflower stay snappy alongside softer bell peppers.",
      "Pack your mixed vegetables tightly with garlic, black peppercorns, and red pepper flakes, leaving 3 cm of headspace. Keep everything submerged beneath a glass weight.",
      "After 7 to 10 days, you can enjoy it straight from the brine—or drain a portion, toss with good extra virgin olive oil, oregano, and a splash of red wine vinegar, and store in the fridge."
    ],
    faqs: [
      {
        q: "Can I add olive oil during fermentation?",
        a: "No—never ferment with oil in the jar, as oil can trap anaerobic pockets and go rancid. Always ferment in salt brine first, then dress with olive oil after refrigerating."
      },
      {
        q: "How long does fermented giardiniera last in the fridge?",
        a: "Kept submerged in its brine in the refrigerator, it stays crisp and delicious for 4 to 6 months."
      }
    ]
  },
  {
    slug: "fermented-garlic-brine-calculator",
    name: "Fermented Garlic",
    shortName: "Garlic",
    seoTitle: "Fermented Garlic Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for mellow, probiotic lacto-fermented garlic cloves.",
    h1: "Fermented Garlic Brine Calculator",
    subtitle: "Mellow, savory probiotic garlic cloves using a clean 2.5%–3% brine.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 300,
    defaultWaterMl: 300,
    idealDaysMin: 14,
    idealDaysMax: 30,
    quickTip:
      "Peel cloves whole without crushing them—whole cloves ferment slowly into buttery, spreadable garlic bombs.",
    guideParagraphs: [
      "Lacto-fermenting raw garlic tames its sharp bite into a rich, savory, lightly tangy flavor you can eat straight or mash into sauces and dressings. A 2.5% to 3% total-weight brine keeps the cloves firm and safe.",
      "Because garlic is dense and antimicrobial, it starts bubbling slower than cabbage. Give it 2 to 4 weeks at room temperature before moving to the fridge, where it continues to mellow for months.",
      "Don't panic if your cloves turn bright teal or blue-green—that is a completely harmless chemical reaction between garlic's sulfur compounds and the acidic brine."
    ],
    faqs: [
      {
        q: "Is blue or green fermented garlic safe to eat?",
        a: "Yes, 100% safe. It's a natural pigment reaction caused by amino acids and sulfur in garlic reacting with acid—and it actually tastes great."
      },
      {
        q: "What about botulism risk with garlic?",
        a: "Unlike garlic stored in oil, lacto-fermented garlic in a 2.5%–3% salt brine rapidly drops in pH as lactic acid bacteria take over, creating an acidic environment where Clostridium botulinum cannot grow."
      }
    ]
  },
  {
    slug: "fermented-red-onions-brine-calculator",
    name: "Fermented Red Onions",
    shortName: "Red Onions",
    seoTitle: "Fermented Red Onions Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Exact salt brine calculator for bright pink, tangy lacto-fermented red onion slices.",
    h1: "Fermented Red Onions Brine Calculator",
    subtitle: "Electric-pink, probiotic red onions with zero vinegar needed.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 450,
    defaultWaterMl: 400,
    idealDaysMin: 4,
    idealDaysMax: 10,
    quickTip:
      "Slice onions pole-to-pole (vertically) instead of into rings—they hold their crunch noticeably better during fermentation.",
    guideParagraphs: [
      "Fermented red onions turn a vivid magenta pink as the brine becomes acidic, delivering all the bright zing of quick-pickled onions plus live probiotics and zero refined sugar.",
      "Use a 2.5% total-weight salt ratio. Add a bay leaf, a few black peppercorns, or a strip of orange peel for a taco-ready upgrade.",
      "Onions ferment quickly because of their natural sugars—taste them starting at Day 4, and move to the fridge once the raw bite softens into a crisp tang."
    ],
    faqs: [
      {
        q: "Why do fermented onions smell strong while fermenting?",
        a: "Alliums release sulfur gases during active fermentation. The smell is completely normal and settles down dramatically once chilled in the fridge."
      },
      {
        q: "Can I use yellow or sweet onions instead?",
        a: "Yes—same 2.5% ratio works great, though red onions give you the signature bright pink brine."
      }
    ]
  },
  {
    slug: "fermented-radishes-brine-calculator",
    name: "Fermented Radishes",
    shortName: "Radishes",
    seoTitle: "Fermented Radishes Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for crisp, peppery lacto-fermented radishes.",
    h1: "Fermented Radishes Brine Calculator",
    subtitle: "Crisp, rosy-pink fermented radish slices ready in under a week.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 400,
    defaultWaterMl: 400,
    idealDaysMin: 4,
    idealDaysMax: 8,
    quickTip:
      "Halve or thickly slice radishes—paper-thin slices soften too quickly, while 4–5 mm coins stay super crunchy.",
    guideParagraphs: [
      "Radishes are fast, forgiving, and turn the entire jar a gorgeous translucent pink within 48 hours. A 2.5% total-weight salt brine mellows their spicy heat while preserving their snap.",
      "Trim the tops and root tips, slice into thick coins or quarters, and pack with a clove of garlic or a pinch of mustard seeds.",
      "They are usually ready in just 4 to 7 days at room temperature. Chill them promptly once they hit your preferred tang so they stay crisp."
    ],
    faqs: [
      {
        q: "Why did my radishes lose their red skin color?",
        a: "The red anthocyanin pigment leaches out of the skins into the acidic brine, tinting the white centers and liquid pink—totally normal."
      },
      {
        q: "Can I ferment daikon radishes with this ratio?",
        a: "Yes! Daikon radish cubes ferment beautifully at 2.5% salt and are the base of Korean kkakdugi."
      }
    ]
  },
  {
    slug: "beet-kvass-salt-calculator",
    name: "Beet Kvass",
    shortName: "Beet Kvass",
    seoTitle: "Beet Kvass Salt Calculator (2% Brine Ratio) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for earthy, probiotic traditional beet kvass.",
    h1: "Beet Kvass Salt Calculator",
    subtitle: "Exact 2% salt ratio for traditional, deeply ruby probiotic beet kvass.",
    defaultMethod: "total",
    defaultSaltPct: 2.0,
    defaultVegGrams: 350,
    defaultWaterMl: 900,
    idealDaysMin: 3,
    idealDaysMax: 7,
    quickTip:
      "Chop beets into chunky 2 cm cubes—never grate them, as grated beets release too much sugar too fast and can turn alcoholic or overly yeasty.",
    guideParagraphs: [
      "Beet kvass is an Eastern European lacto-fermented tonic prized for its earthy, mineral-rich tang. Unlike vegetable pickles where you eat the solids, kvass uses a higher water-to-beet ratio so you harvest the vibrant ruby liquid.",
      "Fill your jar roughly one-third full with chunky chopped organic beets (scrubbed, not peeled if organic), top with filtered water, and salt at 2% of total weight.",
      "Ferment 3 to 6 days at room temperature until lightly effervescent and pleasantly tart, then strain into bottles and refrigerate."
    ],
    faqs: [
      {
        q: "Do I need whey to start beet kvass?",
        a: "No—salt and water alone work cleanly and reliably. Native bacteria on scrubbed organic beets start fermentation naturally without dairy."
      },
      {
        q: "Can I reuse the beets for a second batch of kvass?",
        a: "Yes! Leave the beets in the jar, top with fresh water and a fresh 2% salt brine (water-only method) for a lighter, faster second batch."
      }
    ]
  },
  {
    slug: "fermented-green-beans-brine-calculator",
    name: "Fermented Green Beans (Dilly Beans)",
    shortName: "Green Beans",
    seoTitle: "Fermented Green Beans (Dilly Beans) Brine Calculator | Brine & Batch",
    seoDescription:
      "Exact 3% salt brine calculator for crunchy lacto-fermented dilly beans with garlic and dill.",
    h1: "Fermented Green Beans Brine Calculator",
    subtitle: "Snappy, garlicky lacto-fermented dilly beans with a 3% salt brine.",
    defaultMethod: "total",
    defaultSaltPct: 3.0,
    defaultVegGrams: 450,
    defaultWaterMl: 450,
    idealDaysMin: 4,
    idealDaysMax: 10,
    quickTip:
      "Stand trimmed green beans vertically in a wide-mouth jar packed tightly—they wedge themselves in place below the brine line.",
    guideParagraphs: [
      "Fermented dilly beans are one of the easiest ways to preserve a summer green bean harvest without boiling a water bath canner. A 3% total-weight salt ratio keeps the pods firm and crisp.",
      "Snap off the stem ends, pack upright with fresh dill heads, smashed garlic, and a pinch of red pepper flakes, and pour over your calculated brine.",
      "Start tasting at Day 4—they turn a muted olive green and develop a bright, savory tang by Days 5 to 8."
    ],
    faqs: [
      {
        q: "Should I blanch green beans before fermenting?",
        a: "No—always ferment them raw. Blanching kills the beneficial lactic acid bacteria on the skins and makes the beans soft."
      },
      {
        q: "Can I eat the fermented beans raw after fermenting?",
        a: "Yes, lacto-fermentation breaks down tough fibers and lectins, making them tender-crisp and easy to digest straight from the jar."
      }
    ]
  },
  {
    slug: "fermented-salsa-salt-calculator",
    name: "Fermented Salsa",
    shortName: "Salsa",
    seoTitle: "Fermented Salsa Salt Calculator (2% Ratio) | Brine & Batch",
    seoDescription:
      "Calculate exact salt grams for bubbly, bright lacto-fermented tomato salsa.",
    h1: "Fermented Salsa Salt Calculator",
    subtitle: "Exact 2% dry-salt ratio for fresh, lightly fizzy probiotic salsa.",
    defaultMethod: "total",
    defaultSaltPct: 2.0,
    defaultVegGrams: 800,
    defaultWaterMl: 0,
    idealDaysMin: 2,
    idealDaysMax: 5,
    quickTip:
      "Tomatoes are high in sugar and ferment fast—keep fermented salsa on the counter for just 2 to 4 days, then chill immediately.",
    guideParagraphs: [
      "Lacto-fermented salsa tastes like fresh pico de gallo turned up to eleven—bright, savory, and lightly effervescent. Because tomatoes release plenty of juice, use the dry-salt method (water = 0) at 2% of your total chopped salsa weight.",
      "Weigh your chopped tomatoes, onions, jalapeños, garlic, and cilantro together, multiply by 2% (e.g., 16 g salt for 800 g salsa), mix well, and pack into a jar leaving at least 4 cm of headspace.",
      "Taste daily starting at Day 2. As soon as it's pleasantly tangy and bubbly, move it to the fridge where it keeps for 3 to 4 weeks."
    ],
    faqs: [
      {
        q: "Should I add lime juice before or after fermenting salsa?",
        a: "A splash of fresh lime juice (1–2 tbsp) before fermenting is fine and adds great flavor, or stir it in right before serving for maximum brightness."
      },
      {
        q: "Why is my fermented salsa separating into liquid and solids?",
        a: "Salt draws juice out of tomatoes naturally. Simply stir it before scooping, or drain a little excess juice if you prefer a thicker salsa."
      }
    ]
  },
  {
    slug: "fermented-cauliflower-brine-calculator",
    name: "Fermented Cauliflower",
    shortName: "Cauliflower",
    seoTitle: "Fermented Cauliflower Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for crunchy lacto-fermented cauliflower florets with turmeric, garlic, or curry.",
    h1: "Fermented Cauliflower Brine Calculator",
    subtitle: "Golden, crunchy fermented cauliflower florets with a 2.5%–3% brine.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 550,
    defaultWaterMl: 500,
    idealDaysMin: 5,
    idealDaysMax: 12,
    quickTip:
      "Add 1 teaspoon of ground turmeric and a few peppercorns to the jar for gorgeous golden-yellow florets with warm earthy flavor.",
    guideParagraphs: [
      "Cauliflower florets stay remarkably crunchy in lacto-fermentation and soak up aromatics like turmeric, garlic, mustard seed, and chili flakes.",
      "Break the head into bite-sized florets, pack snugly into your jar, and cover with filtered water. Use a 2.5% to 3% total-weight salt ratio for crisp texture.",
      "At room temperature, cauliflower develops a clean, bright tang in 5 to 10 days. Move to the fridge once it tastes right to you."
    ],
    faqs: [
      {
        q: "Why does fermented cauliflower smell sulfurous?",
        a: "Cauliflower is a cruciferous vegetable (like cabbage and broccoli), so it naturally releases mild sulfur aromas during active fermentation. Once chilled, the flavor is clean and tangy."
      },
      {
        q: "Do cauliflower florets float?",
        a: "Yes—they trap tiny air pockets. Tap the jar gently on the counter after pouring brine to release bubbles, and use a glass weight to hold them under."
      }
    ]
  },
  {
    slug: "curtido-salt-calculator",
    name: "Curtido (Salvadoran Slaw)",
    shortName: "Curtido",
    seoTitle: "Curtido Salt Calculator (2% Dry-Salt Ratio) | Brine & Batch",
    seoDescription:
      "Calculate exact salt grams for traditional fermented Salvadoran curtido with cabbage, carrots, jalapeño, and oregano.",
    h1: "Curtido Salt Calculator",
    subtitle: "Exact 2% dry-salt ratio for zesty, oregano-spiced fermented curtido.",
    defaultMethod: "total",
    defaultSaltPct: 2.0,
    defaultVegGrams: 1000,
    defaultWaterMl: 0,
    idealDaysMin: 4,
    idealDaysMax: 10,
    quickTip:
      "Mexican oregano (crushed between your palms) gives curtido its unmistakable aroma—massage it right in with the 2% salt.",
    guideParagraphs: [
      "Curtido is El Salvador's answer to sauerkraut: thinly shredded cabbage tossed with grated carrot, thinly sliced onion, jalapeño, and Mexican oregano. It uses the exact same 2% dry-salt ratio as sauerkraut.",
      "Weigh your combined shredded vegetables, add 2% non-iodized salt by weight, and massage for 5–8 minutes until the mixture glistens and pools liquid at the bottom of the bowl.",
      "Pack tightly into a jar under a weight. Unlike long-aged kraut, curtido is usually enjoyed young and bright—ready in just 4 to 7 days."
    ],
    faqs: [
      {
        q: "Does traditional curtido use vinegar?",
        a: "Quick curtido uses vinegar, while fermented curtido relies on 2% salt and lactic acid fermentation for natural tang and probiotics. You can add a tiny splash of apple cider vinegar right before serving if you like."
      },
      {
        q: "What should I serve fermented curtido with?",
        a: "Pupusas are the classic pairing, and it's also incredible on tacos, grilled meats, grain bowls, and sandwiches."
      }
    ]
  },
  {
    slug: "fermented-limes-salt-calculator",
    name: "Fermented Limes (Preserved Limes)",
    shortName: "Fermented Limes",
    seoTitle: "Fermented & Preserved Limes Salt Calculator (5% Ratio) | Brine & Batch",
    seoDescription:
      "Calculate exact salt grams for Moroccan-style preserved limes and lacto-fermented citrus wedges.",
    h1: "Fermented Limes Salt Calculator",
    subtitle: "Exact 5% salt ratio for fragrant, jammy lacto-fermented limes.",
    defaultMethod: "total",
    defaultSaltPct: 5.0,
    defaultVegGrams: 600,
    defaultWaterMl: 0,
    idealDaysMin: 21,
    idealDaysMax: 35,
    quickTip:
      "Quarter limes almost through to the base (keeping them attached), pack the salt right into the cuts, and press down hard so fresh lime juice submerges the fruit.",
    guideParagraphs: [
      "Preserved limes (and lemons) use a higher 5% salt ratio by fruit weight—which balances their bright acidity and keeps them safe while they soften over 3 to 5 weeks.",
      "Scrub organic, unwaxed limes thoroughly, quarter them without cutting all the way through the bottom, and massage in 5% non-iodized salt. Pack tightly into a jar so the limes sit completely in their own juice (top up with extra fresh lime juice if needed).",
      "After 3–4 weeks at room temperature, the rinds turn tender, floral, and intensely savory—rinse lightly and dice finely into curries, rice bowls, tacos, and marinades."
    ],
    faqs: [
      {
        q: "Can I use regular grocery store limes?",
        a: "Organic unwaxed limes are best because you eat the rind. If using conventional limes, scrub them well in warm water with a brush before slicing."
      },
      {
        q: "Why use 5% salt instead of 2% for limes?",
        a: "Citrus rinds are thick and ferment slowly over a full month; 5% salt prevents surface spoilage and creates that classic silky preserved-citrus texture."
      }
    ]
  },
  {
    slug: "fermented-cherry-tomatoes-brine-calculator",
    name: "Fermented Cherry Tomatoes",
    shortName: "Cherry Tomatoes",
    seoTitle: "Fermented Cherry Tomatoes Brine Calculator (2.5% Salt) | Brine & Batch",
    seoDescription:
      "Exact 2.5% salt brine calculator for fizzy, umami-packed lacto-fermented whole cherry tomatoes.",
    h1: "Fermented Cherry Tomatoes Brine Calculator",
    subtitle: "Fizzy, burst-in-your-mouth summer cherry tomatoes in just 3–5 days.",
    defaultMethod: "total",
    defaultSaltPct: 2.5,
    defaultVegGrams: 500,
    defaultWaterMl: 450,
    idealDaysMin: 3,
    idealDaysMax: 6,
    quickTip:
      "Prick each whole cherry tomato once with a toothpick so brine can penetrate the skin and prevent bursting.",
    guideParagraphs: [
      "Whole lacto-fermented cherry tomatoes turn lightly carbonated and intensely savory—like tiny umami bombs for pasta, salads, and sourdough toast. A 2.5% total-weight salt brine keeps them bright without over-salting.",
      "Pack firm, unblemished cherry tomatoes gently (don't crush them) with fresh basil, garlic cloves, and a few peppercorns, then cover with filtered water and dissolve 2.5% salt by total weight.",
      "Because tomatoes are high in natural sugar, they ferment very fast—start tasting at Day 3 and move them to the fridge by Day 5 before they turn mushy."
    ],
    faqs: [
      {
        q: "Do I have to poke holes in cherry tomatoes?",
        a: "One tiny toothpick prick per tomato helps salt enter evenly and stops the skins from splitting as CO2 builds up inside."
      },
      {
        q: "Can I use the leftover tomato brine?",
        a: "Yes! Fermented tomato brine makes an unreal Bloody Mary base, salad dressing, or cold gazpacho starter."
      }
    ]
  },
  {
    slug: "fermented-asparagus-brine-calculator",
    name: "Fermented Asparagus",
    shortName: "Asparagus",
    seoTitle: "Fermented Asparagus Brine Calculator (3% Salt) | Brine & Batch",
    seoDescription:
      "Calculate exact salt and water for crisp, garlicky lacto-fermented asparagus spears.",
    h1: "Fermented Asparagus Brine Calculator",
    subtitle: "Snappy, lemon-garlic fermented asparagus spears with a 3% salt brine.",
    defaultMethod: "total",
    defaultSaltPct: 3.0,
    defaultVegGrams: 450,
    defaultWaterMl: 500,
    idealDaysMin: 3,
    idealDaysMax: 7,
    quickTip:
      "Choose medium-thick, firm asparagus spears (pencil-thin ones turn soft) and pack them upright with strips of lemon peel and garlic.",
    guideParagraphs: [
      "Lacto-fermented asparagus preserves peak spring spears with crisp snap and bright garlicky tang. Trim woody ends so the spears stand just below the neck of a tall wide-mouth jar.",
      "Use a 3% total-weight salt ratio (weighing both asparagus and water) along with smashed garlic, lemon zest, dill, and a pinch of red chili flakes.",
      "Asparagus ferments fairly quickly—taste a spear at Day 3 or 4 and chill as soon as it's pleasantly tangy and still crisp."
    ],
    faqs: [
      {
        q: "Why did my fermented asparagus tips get soft?",
        a: "Asparagus tips are delicate and ferment faster than the stalks. Use thicker spears, 3% salt, and move the jar to the fridge by Day 4–5."
      },
      {
        q: "Can I add a bay leaf for extra crunch?",
        a: "Yes—tannins in a bay leaf or grape leaf help keep asparagus stalks snappy."
      }
    ]
  }
];

export function getPresetBySlug(slug: string): FermentPreset | undefined {
  return FERMENT_PRESETS.find((p) => p.slug === slug);
}
