import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchCategories, fetchProduct, fetchProducts } from "../../store/productsSlice";
import { addToCart, selectCartCount } from "../../store/cartSlice";
import { formatPrice, getDiscountPercent, getPrices } from "../../utils/format";
import { imageUrl } from "../../api";
import Breadcrumbs from "../../components/Breadcrumbs";
import DiscountBadge from "../../components/DiscountBadge";
import QuantityControl from "../../components/QuantityControl";
import Button from "../../components/Button";
import Icon from "../../components/Icon";
import ProductList from "../../components/ProductList";
import EmptyState from "../../components/EmptyState";
import styles from "./ProductPage.module.css";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { product, productStatus, products, categories, error } = useAppSelector(
    (state) => state.products,
  );
  const cartCount = useAppSelector(selectCartCount);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    dispatch(fetchProduct(id));
    setQty(1);
    setAdded(false);
  }, [dispatch, id]);

  useEffect(() => {
    if (!products.length) dispatch(fetchProducts());
    if (!categories.length) dispatch(fetchCategories());
  }, [dispatch, products.length, categories.length]);

  const { current, old } = getPrices(product ?? {});
  const percent = product ? getDiscountPercent(product) : 0;

  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 4);
  }, [products, product]);

  const category = categories.find((item) => item.id === product?.categoryId);

  if (productStatus === "failed") {
    // «Товар не найден» приходит от бэкенда, всё остальное — проблема со связью.
    const notFound = error === "Товар не найден";
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState
          title={notFound ? "Такой клетки нет" : "Товар не загрузился"}
          text={
            notFound
              ? "Возможно, товар убрали из каталога или ссылка устарела."
              : error ?? "Сервер не ответил. Проверьте, что бэкенд запущен, и повторите."
          }
          actionLabel={notFound ? "Вернуться в каталог" : "Попробовать снова"}
          actionTo={notFound ? "/products" : undefined}
          onAction={notFound ? undefined : () => dispatch(fetchProduct(id))}
        />
      </div>
    );
  }

  // idle — состояние до первого запроса: показываем скелетон,
  // иначе компонент упадёт на product.title.
  if (productStatus === "loading" || productStatus === "idle" || !product) {
    return (
      <div className={`container ${styles.page}`}>
        <div className={styles.loading}>
          <div className={styles.loadingImage} />
          <div className={styles.loadingInfo}>
            <span /><span /><span />
          </div>
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    for (let index = 0; index < qty; index += 1) {
      dispatch(addToCart(product));
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Лавка", to: "/" },
            { label: "Каталог", to: "/products" },
            { label: product.title },
          ]}
        />

        <div className={styles.layout}>
          <div className={styles.gallery}>
            <div className={styles.media}>
              <span className={styles.plateNo}>табл. {String(product.id).padStart(2, "0")}</span>
              <img src={imageUrl(product.image)} alt={product.title} width="900" height="900" />
              {percent > 0 && <DiscountBadge percent={percent} size="lg" className={styles.badge} />}
            </div>

            <p className={styles.note}>
              Иллюстрация может отличаться от внешнего вида товара.
            </p>
          </div>

          <div className={styles.info}>
            <Link to={`/categories/${product.categoryId}`} className={styles.category}>
              {category?.title ?? "Каталог"}
              <Icon name="chevronRight" size={13} />
            </Link>

            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.prices}>
              <span className={styles.current}>{formatPrice(current)}</span>
              {old && <s className={styles.old}>{formatPrice(old)}</s>}
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.buy}>
              <QuantityControl value={qty} onChange={setQty} />
              <Button size="lg" onClick={handleAdd} iconLeft={added ? "check" : "cart"}>
                {added ? "Добавлено" : "В корзину"}
              </Button>
            </div>

            {cartCount > 0 && (
              <Link to="/cart" className={styles.toCart}>
                В корзине {cartCount} — перейти
                <Icon name="arrowRight" size={15} />
              </Link>
            )}

            <dl className={styles.specs}>
              <div className="leader">
                <dt>артикул</dt>
                <dd>ГК-{String(product.id).padStart(3, "0")}</dd>
              </div>
              <div className="leader">
                <dt>наличие</dt>
                <dd>на складе</dd>
              </div>
              <div className="leader">
                <dt>возврат</dt>
                <dd>14 дней</dd>
              </div>
            </dl>

            <div className={styles.details}>
              <details>
                <summary>
                  Доставка и оплата
                  <Icon name="chevronDown" size={16} />
                </summary>
                <p>
                  Возим по городу на следующий день после оформления. Оплата при получении —
                  наличными или картой. За город — по договорённости.
                </p>
              </details>

              <details>
                <summary>
                  Возврат и обмен
                  <Icon name="chevronDown" size={16} />
                </summary>
                <p>
                  Клетку принимаем назад в течение 14 дней, если она цела и не перекрашена.
                  Проверяем состояние на месте.
                </p>
              </details>

              <details>
                <summary>
                  О лавке
                  <Icon name="chevronDown" size={16} />
                </summary>
                <p>
                  Лавка клеток, замков и цепей. Работаем с 2025 года, доставляем по Владивостоку.
                </p>
              </details>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className={styles.related}>
            <div className={styles.relatedHead}>
              <h2 className={styles.relatedTitle}>С этой клеткой берут</h2>
              <Link to="/products" className={styles.relatedLink}>
                Весь каталог
                <Icon name="arrowRight" size={15} />
              </Link>
            </div>
            <ProductList products={related} status="succeeded" columns={4} />
          </section>
        )}
      </div>
    </div>
  );
}
