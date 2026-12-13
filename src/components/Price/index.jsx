import { formatPrice, getPrices } from "../../utils/format";
import styles from "./Price.module.css";

/** Цена, старая цена и признак скидки — одна разметка на весь сайт. */
export default function Price({ product, size = "md", align = "left" }) {
  const { current, old } = getPrices(product);

  return (
    <p className={`${styles.price} ${styles[size]} ${align === "right" ? styles.right : ""}`}>
      <span className={styles.current}>{formatPrice(current)}</span>
      {old && <s className={styles.old}>{formatPrice(old)}</s>}
    </p>
  );
}
