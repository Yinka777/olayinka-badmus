import styles from "./Index.module.css";
import { TransitionLink } from "@/components/transitions/TransitionLink";
import { getHomeProjects } from "@/features/home/data/getHomeProjects";
import { getPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return getPageMetadata({
    title: "Index",
    path: "/archive",
    description:
      "An archive of selected projects and creative explorations by Olayinka Badmus.",
  });
}

export default async function IndexPage() {
  const projects = await getHomeProjects();
  return (
    <main className={styles.page}>
      <div className={styles.index}>
        {projects.map((category) => (
          <section
            key={category.categoryKey}
            className={styles.category}
          >
            <h1 className={styles.categoryTitle}>
              {category.title}
            </h1>

            <div className={styles.projects}>
              {category.subprojects.map(
                (project, index) => (
                  <TransitionLink
                    key={project.href}
                    href={project.href}
                    className={styles.project}
                    transitionImage={{
                      src: project.image.src,
                      alt: project.image.alt,
                    }}
                  >
                    <span className={styles.number}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={styles.projectTitle}>
                      {project.title}
                    </span>
                  </TransitionLink>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}