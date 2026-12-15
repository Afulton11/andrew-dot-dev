import type { MetadataRoute } from "next";
import { profile } from "../lib/profile";
import { workflows } from "../lib/workflows";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: profile.site }, { url: new URL(workflows.path, profile.site).href }];
}
