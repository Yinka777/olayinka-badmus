import { HomeIdentity } from "@/features/home/components/HomeIdentity";
import { HomeProjectMorph } from "@/features/home/components/HomeProjectMorph";
import { getHomeProjects } from "@/features/home/data/getHomeProjects";
import { getSiteSettings } from "@/sanity/lib/getSiteSettings";
import { getPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import styles from "./Home.module.css";

import {
  personStructuredData,
  websiteStructuredData,
} from "@/lib/structuredData";

export async function generateMetadata() {
  return getPageMetadata({
    path: "/",
  });
}

export default async function HomePage() {
  const settings = await getSiteSettings();
  const projects = await getHomeProjects(settings);
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",

          "@graph": [
            personStructuredData,
            websiteStructuredData,
          ],
        }}
      />
      <section className={styles.layout}>
        <HomeIdentity
          name={settings?.name ?? "Yinka Badmus"}
          role={
            settings?.role ??
            "Designer / Creative Director"
          }
          location={settings?.location ?? "Toronto"}
        />

        <HomeProjectMorph projects={projects} />
      </section>
    </main>
  );
}