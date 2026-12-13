import styles from "./Skeleton.module.css";

/** Скелетон сетки: держит высоту страницы, пока грузится каталог. */
export default function Skeleton({ count = 8 }) {
  return (
    <div className={styles.grid} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.card}>
          <div className={styles.media} />
          <div className={styles.lines}>
            <span className={styles.line} />
            <span className={`${styles.line} ${styles.short}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
