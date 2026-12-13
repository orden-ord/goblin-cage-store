import { Link } from "react-router-dom";
import styles from "./EmptyState.module.css";

/** Пустое состояние: объясняет, что произошло, и даёт один выход. */
export default function EmptyState({ title, text, actionLabel, actionTo, onAction }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.mark} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M6 13 16 7l10 6" />
          <rect x="7" y="13" width="18" height="14" />
          <path d="M11.5 13v14M16 13v14M20.5 13v14" />
        </svg>
      </span>
      <h3 className={styles.title}>{title}</h3>
      {text && <p className={styles.text}>{text}</p>}
      {actionTo && (
        <Link to={actionTo} className={styles.action}>
          {actionLabel}
        </Link>
      )}
      {onAction && (
        <button type="button" className={styles.action} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
