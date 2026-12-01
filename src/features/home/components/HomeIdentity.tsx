import styles from "./HomeIdentity.module.css";

import {
  TransitionLink,
} from "@/components/transitions/TransitionLink";

export function HomeIdentity() {
  return (
    <aside className={styles.identity}>
      <TransitionLink href="/about">
        <h1 className={styles.name}>
          Yinka Badmus
        </h1>
      </TransitionLink>

      <p className={styles.role}>
        Designer / Creative Director
      </p>

      <p className={styles.location}>
        Toronto
      </p>
    </aside>
  );
}