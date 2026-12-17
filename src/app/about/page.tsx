import { AboutSnakeGame } from "@/features/about/components/AboutSnakeGame";
import { PortableText } from "@portabletext/react";
import { getSiteSettings } from "@/sanity/lib/getSiteSettings";

import styles from "./About.module.css";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <main className={styles.page}>
      <AboutSnakeGame />

      <div className={styles.content}>
        <section className={styles.about}>
          {settings?.biography?.length ? (
            <PortableText
              value={settings.biography}
            />
          ) : (
            <p>
              Yinka Badmus is a designer and creative
              practitioner working across digital,
              physical, and cultural spaces. His
              practice is rooted in curiosity,
              research, and experimentation,
              exploring how objects, images, systems,
              and environments shape the way we
              experience and understand the world.
              Moving between design, technology,
              publishing, and art direction, his
              work seeks to create thoughtful,
              functional, and culturally resonant
              experiences.
            </p>
          )}
        </section>

        <section className={styles.enquiries}>
          {settings?.enquiries?.length ? (
            <PortableText
              value={settings.enquiries}
            />
          ) : (
            <p>
              For projects, collaborations,
              commissions and other enquiries:
            </p>
          )}

          {settings?.email && (
            <a href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          )}

          {settings?.socialLinks?.map((link) => (
            <div key={link._key}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}