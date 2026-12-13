import { Link } from "react-router-dom";
import styles from "./Logo.module.css";

/** Знак лавки: клетка в латунном кольце и словесный знак. */
export default function Logo({ tone = "light", compact = false }) {
  return (
    <Link to="/" className={`${styles.logo} ${styles[tone]}`} aria-label="Goblin Cage Store — на главную">
      <span className={styles.mark} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M6 13 16 7l10 6" />
          <rect x="7" y="13" width="18" height="14" />
          <path d="M11.5 13v14M16 13v14M20.5 13v14" />
          <path d="M16 4.6v2.4" />
        </svg>
      </span>
      <span className={styles.text}>
        <span className={styles.name}>Goblin Cage</span>
        {!compact && <span className={styles.sub}>лавка клеток · 2025</span>}
      </span>
    </Link>
  );
}
