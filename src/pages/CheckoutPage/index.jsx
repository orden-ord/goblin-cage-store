import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearCart, selectCartItems, selectCartTotal } from "../../store/cartSlice";
import { api } from "../../api";
import { formatPrice } from "../../utils/format";
import OrderForm from "../../components/OrderForm";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import Icon from "../../components/Icon";
import styles from "./CheckoutPage.module.css";

const deliveryLabels = {
  courier: "Курьером",
  pickup: "Самовывоз",
};

const paymentLabels = {
  cash: "При получении",
  card: "Онлайн",
};

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);

  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (values) => {
    setError(null);
    setSending(true);
    try {
      await api.sendOrder({
        ...values,
        total,
        items: items.map((item) => ({ id: item.id, title: item.title, qty: item.qty, price: item.price })),
      });

      setOrder({
        number: `ГК-${Math.floor(1000 + Math.random() * 9000)}`,
        total,
        items,
        values,
      });
      dispatch(clearCart());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Сервер не ответил. Проверьте, что бэкенд запущен, и попробуйте снова.");
    } finally {
      setSending(false);
    }
  };

  if (order) {
    return (
      <div className={`container ${styles.page}`}>
        <div className={styles.success}>
          <span className={styles.successMark}>
            <Icon name="check" size={30} strokeWidth={2.2} />
          </span>

          <h1 className={styles.successTitle}>Заказ {order.number} принят</h1>
          <p className={styles.successText}>
            Мы позвоним по номеру {order.values.phone}, чтобы подтвердить время.
            Доставка: {deliveryLabels[order.values.delivery]?.toLowerCase()}, оплата:{" "}
            {paymentLabels[order.values.payment]?.toLowerCase()}.
          </p>

          <ul className={styles.receipt}>
            {order.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} <b>× {item.qty}</b>
                </span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
            <li className={styles.receiptTotal}>
              <span>Итого</span>
              <span>{formatPrice(order.total)}</span>
            </li>
          </ul>

          <div className={styles.successActions}>
            <Button to="/products" size="lg" iconRight="arrowRight">
              Вернуться в каталог
            </Button>
            <Button variant="secondary" onClick={() => navigate("/")}>
              На главную
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className={`container ${styles.page}`}>
        <h1 className={styles.emptyTitle}>Оформление заказа</h1>
        <EmptyState
          title="Оформлять нечего"
          text="Корзина пуста. Выберите товар в каталоге."
          actionLabel="В каталог"
          actionTo="/products"
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <header className={styles.head}>
            <p className={styles.kicker}>оформление</p>
            <h1 className={styles.title}>Куда и кому</h1>
            <p className={styles.subtitle}>
              Заполните поля — мы свяжемся для подтверждения.
            </p>
          </header>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <OrderForm onSubmit={handleSubmit} submitting={sending} />
        </div>

        <aside className={styles.aside}>
          <h2 className={styles.asideTitle}>Состав заказа</h2>

          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.itemTitle}>
                  {item.title}
                  <b>× {item.qty}</b>
                </span>
                <span className={styles.itemPrice}>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <div className={styles.totalRow}>
            <span>К оплате</span>
            <b>{formatPrice(total)}</b>
          </div>

          <Button to="/cart" variant="secondary" fullWidth iconLeft="arrowLeft">
            Изменить корзину
          </Button>
        </aside>
      </div>
    </div>
  );
}
