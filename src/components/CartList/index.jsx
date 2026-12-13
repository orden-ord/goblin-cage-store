import CartItem from "../CartItem";
import styles from "./CartList.module.css";

/** Список позиций корзины. Разметка отдельно, чтобы страница читалась легче. */
export default function CartList({ items }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
