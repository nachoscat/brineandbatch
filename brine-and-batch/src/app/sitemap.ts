import type { MetadataRoute } from "next";
import { FERMENT_PRESETS } from "@/data/presets";
import { FERMENT_RECIPES } from "@/data/recipes";

export const dynamic = "force-static";

const BASE_URL = "https://www.brineandbatch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const presetUrls = FERMENT_PRESETS.map((preset) => ({
    url: `${BASE_URL}/${preset.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const recipeUrls = FERMENT_RECIPES.map((recipe) => ({
    url: `${BASE_URL}/recipes/${recipe.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/brine-rescue-calculator`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jar-tare-weight-chart`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/recipes`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/salt-weight-conversion-table`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...recipeUrls,
    ...presetUrls,
  ];
}
