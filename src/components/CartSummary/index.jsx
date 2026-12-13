import { useAppSelector } from "../../store/hooks";
import {
  selectCartDelivery,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal,
} from "../../store/cartSlice";
import { formatPrice, freeDeliveryFrom } from "../../utils/format";
import Button from "../Button";
import styles from "./CartSummary.module.css";

/** Итог заказа. Показывает, сколько не хватает до бесплатной доставки. */
export default function CartSummary({ mode = "cart" }) {
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const delivery = useAppSelector(selectCartDelivery);
  const total = useAppSelector(selectCartTotal);

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const missing = Math.max(0, freeDeliveryFrom - subtotal);
  const progress = Math.min(100, Math.round((subtotal / freeDeliveryFrom) * 100));

  return (
    <aside className={styles.summary}>
      <h2 className={styles.title}>Итого</h2>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>
            Товары <span className={styles.muted}>({count})</span>
          </dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className={styles.row}>
          <dt>Доставка</dt>
          <dd>{delivery === 0 ? <span className={styles.free}>бесплатно</span> : formatPrice(delivery)}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>К оплате</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      <div className={styles.delivery}>
        {missing > 0 ? (
          <p className={styles.deliveryText}>
            До бесплатной доставки <b>{formatPrice(missing)}</b>
          </p>
        ) : (
          <p className={`${styles.deliveryText} ${styles.deliveryDone}`}>Доставка бесплатная</p>
        )}
        <div className={styles.track} aria-hidden="true">
          <span className={styles.fill} style={{ width: `${progress}%` }} />
        </div>
      </div>

      {mode === "cart" ? (
        <Button to="/checkout" size="lg" fullWidth iconRight="arrowRight">
          Оформить заказ
        </Button>
      ) : (
        <Button to="/cart" variant="secondary" fullWidth iconLeft="arrowLeft">
          Вернуться в корзину
        </Button>
      )}

    </aside>
  );
}
