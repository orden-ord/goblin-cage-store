import { Link } from "react-router-dom";
import { imageUrl } from "../../api";
import { positions } from "../../utils/format";
import Icon from "../Icon";
import styles from "./CategoryItem.module.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Строка указателя категорий — вместо карточки: номер, название, счётчик. */
export default function CategoryItem({ category, count, index, onEnter, onLeave }) {
  return (
    <li className={styles.item}>
      <Link
        to={`/categories/${category.id}`}
        className={styles.link}
        onMouseEnter={(event) => onEnter?.(category, event)}
        onMouseMove={(event) => onEnter?.(category, event)}
        onMouseLeave={onLeave}
        onFocus={(event) => onEnter?.(category, event)}
        onBlur={onLeave}
      >
        <span className={styles.no}>{ROMAN[index] ?? index + 1}</span>
        <span className={styles.title}>{category.title}</span>
        <span className={styles.leader} aria-hidden="true" />
        <span className={styles.count}>{count != null ? positions(count) : ""}</span>
        <span className={styles.arrow} aria-hidden="true">
          <Icon name="arrowRight" size={17} />
        </span>
      </Link>
    </li>
  );
}
