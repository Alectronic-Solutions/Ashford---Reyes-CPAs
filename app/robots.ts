import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers may read the pages, which is how they see the noindex on each one.
    rules: { userAgent: '*', allow: '/' },
  };
}
