import { Link } from "react-router-dom";
import Icon from "../Icon";
import styles from "./SectionTitle.module.css";

/** Шапка раздела: номер в левом поле, название, пояснение, ссылка. */
export default function SectionTitle({
  no,
  title,
  description,
  linkLabel,
  linkTo,
  children,
  className = "",
}) {
  return (
    <header className={`${styles.head} ${className}`}>
      {no && <span className={styles.no}>{no}</span>}

      <div className={styles.main}>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
        {children}
      </div>

      {linkLabel && linkTo && (
        <Link to={linkTo} className={styles.link}>
          {linkLabel}
          <Icon name="arrowRight" size={15} />
        </Link>
      )}
    </header>
  );
}
