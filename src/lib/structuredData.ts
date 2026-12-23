import { SITE_CONFIG } from "./siteConfig";

export const PERSON_ID =
  `${SITE_CONFIG.url}/#person`;

export const WEBSITE_ID =
  `${SITE_CONFIG.url}/#website`;

export const personStructuredData = {
  "@type": "Person",
  "@id": PERSON_ID,

  name: SITE_CONFIG.name,
  url: `${SITE_CONFIG.url}/about`,
};

export const websiteStructuredData = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,

  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,

  publisher: {
    "@id": PERSON_ID,
  },
};