import { client } from "./client";
import { SITE_SETTINGS_QUERY } from "./queries";

import type { SiteSettings } from "@/sanity/types";

export async function getSiteSettings(): Promise<
  SiteSettings | null
> {
  return client.fetch<SiteSettings | null>(
    SITE_SETTINGS_QUERY,
    {},
    {
      next: {
        revalidate: 0,
      },
    },
  );
}