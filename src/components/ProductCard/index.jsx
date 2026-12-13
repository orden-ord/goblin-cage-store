import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart, selectIsInCart } from "../../store/cartSlice";
import { formatPrice, getDiscountPercent, getPrices } from "../../utils/format";
import { imageUrl } from "../../api";
import Icon from "../Icon";
import styles from "./ProductCard.module.css";

/**
 * Карточка товара как оттиск: номер таблицы, пластина с уголками,
 * цена набором, ярлык скидки поверх.
 */
export default function ProductCard({ product, index = 0 }) {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector(selectIsInCart(product.id));
  const [justAdded, setJustAdded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const percent = getDiscountPercent(product);
  const { current, old } = getPrices(product);

  const handleAdd = (event) => {
    event.preventDefault();
    dispatch(addToCart(product));
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1300);
  };

  return (
    <article className={styles.card} style={{ "--delay": `${Math.min(index, 6) * 40}ms` }}>
      <div className={styles.media}>
        <Link to={`/products/${product.id}`} className={styles.mediaLink} aria-label={product.title}>
          {imageFailed ? (
            <span className={styles.placeholder} aria-hidden="true">
              <Icon name="cage" size={30} />
            </span>
          ) : (
            <img
              src={imageUrl(product.image)}
              alt={product.title}
              width="900"
              height="900"
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </Link>

        {percent > 0 && (
          <span className={styles.sale} aria-label={`Скидка ${percent} процентов`}>
            −{percent}%
          </span>
        )}

        <button
          type="button"
          className={`${styles.quick} ${inCart ? styles.quickOn : ""} ${justAdded ? styles.quickDone : ""}`}
          onClick={handleAdd}
        >
          <Icon name={justAdded || inCart ? "check" : "cart"} size={15} />
          {justAdded ? "Добавлено" : inCart ? "В корзине" : "В корзину"}
        </button>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>

        <p className={styles.price}>
          <span className={styles.current}>{formatPrice(current)}</span>
          {old && <s className={styles.old}>{formatPrice(old)}</s>}
        </p>
      </div>
    </article>
  );
}
