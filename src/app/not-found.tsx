import Link from "next/link";
import styles from "./NotFound.module.css";
import { NotFoundMessage } from
  "@/features/errors/components/NotFoundMessage";
import { NotFoundPolygon } from
  "@/features/errors/components/NotFoundPolygon";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <h1
          className={styles.code}
          aria-label="404 — Page not found"
        >
          <span aria-hidden="true">4</span>

          <NotFoundPolygon className={styles.polygon} />

          <span aria-hidden="true">4</span>
        </h1>

        <div className={styles.message}>
          <p>
            <NotFoundMessage />
          </p>

          <p className={styles.description}>
            Page not found.
          </p>
        </div>

        <div className={styles.links}>
          <Link href="/">
            ← Return home
          </Link>

          <Link href="/archive">
            Explore index →
          </Link>
        </div>
      </div>
    </main>
  );
}