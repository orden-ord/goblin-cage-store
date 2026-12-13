import { Link } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { selectCartItems } from "../../store/cartSlice";
import { productsWord } from "../../utils/format";
import CartList from "../../components/CartList";
import CartSummary from "../../components/CartSummary";
import EmptyState from "../../components/EmptyState";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const items = useAppSelector(selectCartItems);

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.head}>
          <div>
            <p className={styles.kicker}>заказ</p>
            <h1 className={styles.title}>Корзина</h1>
          </div>
          {items.length > 0 && (
            <p className={styles.count}>
              {productsWord(items.reduce((sum, item) => sum + item.qty, 0))}
            </p>
          )}
        </header>

        {items.length === 0 ? (
          <EmptyState
            title="Корзина пуста"
            text="Пока здесь нет товаров. Добавьте что-нибудь из каталога."
            actionLabel="В каталог"
            actionTo="/products"
          />
        ) : (
          <div className={styles.layout}>
            <div className={styles.list}>
              <CartList items={items} />
              <Link to="/products" className={styles.continue}>
                ← Продолжить покупки
              </Link>
            </div>

            <div className={styles.summary}>
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
