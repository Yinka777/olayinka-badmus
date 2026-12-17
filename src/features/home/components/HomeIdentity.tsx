import styles from "./HomeIdentity.module.css";

import {
  TransitionLink,
} from "@/components/transitions/TransitionLink";

type HomeIdentityProps = {
  name: string;
  role?: string | null;
  location?: string | null;
};

export function HomeIdentity({
  name,
  role,
  location,
}: HomeIdentityProps) {
  return (
    <aside className={styles.identity}>
      <TransitionLink href="/about">
        <h1 className={styles.name}>
          {name}
        </h1>
      </TransitionLink>

      {role && (
        <p className={styles.role}>
          {role}
        </p>
      )}

      {location && (
        <p className={styles.location}>
          {location}
        </p>
      )}
    </aside>
  );
}