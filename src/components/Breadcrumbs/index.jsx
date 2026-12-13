import { Link } from "react-router-dom";
import Icon from "../Icon";
import styles from "./Breadcrumbs.module.css";

/** Хлебные крошки: путь от лавки до конкретной страницы. */
export default function Breadcrumbs({ items }) {
  return (
    <nav className={styles.nav} aria-label="Хлебные крошки">
      <ol className={styles.list}>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={styles.item}>
              {item.to && !last ? (
                <Link to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              ) : (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              )}
              {!last && <Icon name="chevronRight" size={12} className={styles.sep} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
