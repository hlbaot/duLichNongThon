import type { MetadataRoute } from "next";
import { contestDestinations } from "@/lib/contest-results";
import { SITE_URL, destinationUrl, publicImageUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...contestDestinations.map(destination => {
      const image = publicImageUrl(destination.thumbnailUrl);
      return {
        url: destinationUrl(destination.slug),
        ...(image ? { images: [image] } : {}),
      };
    }),
  ];
}
