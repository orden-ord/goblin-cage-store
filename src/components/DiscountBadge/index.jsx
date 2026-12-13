import styles from "./DiscountBadge.module.css";

/** Ярлык скидки. Уголок-«ценник» — единственный элемент, который кричит в карточке. */
export default function DiscountBadge({ percent, size = "md", className = "" }) {
  if (!percent) return null;
  return (
    <span
      className={`${styles.badge} ${styles[size]} ${className}`}
      aria-label={`Скидка ${percent} процентов`}
    >
      −{percent}%
    </span>
  );
}
