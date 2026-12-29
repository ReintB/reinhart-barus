import type { MetadataRoute } from "next";
import { site } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site, lastModified: new Date() }];
}
