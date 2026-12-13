import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../store/hooks";
import { removeFromCart, setQuantity } from "../../store/cartSlice";
import { formatPrice } from "../../utils/format";
import { imageUrl } from "../../api";
import QuantityControl from "../QuantityControl";
import Icon from "../Icon";
import styles from "./CartItem.module.css";

/** Строка корзины: картинка, название, количество, цена позиции. */
export default function CartItem({ item }) {
  const dispatch = useAppDispatch();
  const [imageFailed, setImageFailed] = useState(false);

  const title = item.title || "Товар";
  const hasImage = Boolean(item.image) && !imageFailed;
  const linkTo = item.id ? `/products/${item.id}` : "/products";

  return (
    <article className={styles.item}>
      <Link to={linkTo} className={styles.thumb}>
        {hasImage ? (
          <img
            src={imageUrl(item.image)}
            alt={title}
            width="180"
            height="180"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            <Icon name="cage" size={26} />
          </span>
        )}
      </Link>

      <div className={styles.body}>
        <Link to={linkTo} className={styles.title}>
          {title}
        </Link>
        <span className={styles.unit}>{formatPrice(item.price)} за штуку</span>

        <div className={styles.controls}>
          <QuantityControl
            value={item.qty}
            onChange={(qty) => dispatch(setQuantity({ id: item.id, qty }))}
            size="sm"
          />
          <button
            type="button"
            className={styles.remove}
            onClick={() => dispatch(removeFromCart(item.id))}
            aria-label={`Убрать «${title}» из корзины`}
          >
            <Icon name="trash" size={15} />
            Убрать
          </button>
        </div>
      </div>

      <div className={styles.total}>{formatPrice(item.price * item.qty)}</div>
    </article>
  );
}
