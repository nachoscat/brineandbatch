import type { MetadataRoute } from "next";
import { FERMENT_PRESETS } from "@/data/presets";

export const dynamic = "force-static";

// Update this to your real domain once registered
const BASE_URL = "https://brineandbatch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const presetUrls = FERMENT_PRESETS.map((preset) => ({
    url: `${BASE_URL}/${preset.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...presetUrls,
  ];
}
