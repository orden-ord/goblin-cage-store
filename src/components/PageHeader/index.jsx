import styles from "./PageHeader.module.css";

/** Шапка внутренней страницы: ярлык, титул, пояснение и счётчик в одну линию. */
export default function PageHeader({ kicker, title, description, meta, children }) {
  return (
    <header className={styles.header}>
      {kicker && <p className={styles.kicker}>{kicker}</p>}

      <div className={styles.row}>
        <h1 className={styles.title}>{title}</h1>
        {meta && <span className={styles.meta}>{meta}</span>}
      </div>

      {description && <p className={styles.description}>{description}</p>}
      {children}
    </header>
  );
}
