import ProductCard from "../ProductCard";
import Skeleton from "../Skeleton";
import EmptyState from "../EmptyState";
import styles from "./ProductList.module.css";

/**
 * Сетка товаров. Различает четыре состояния: загрузка, ошибка сервера,
 * пустой результат фильтров и нормальный список. Раньше ошибка выглядела
 * как «ничего не нашлось» — это вводило в заблуждение.
 */
export default function ProductList({
  products = [],
  status = "idle",
  columns = 4,
  emptyTitle = "Здесь пока пусто",
  emptyText = "Попробуйте снять фильтры или заглянуть в другой раздел.",
  emptyActionLabel,
  emptyActionTo,
  errorTitle = "Каталог не загрузился",
  errorText,
  onRetry,
}) {
  if (status === "loading" || status === "idle") {
    return <Skeleton count={columns * 2} />;
  }

  if (status === "failed") {
    return (
      <EmptyState
        title={errorTitle}
        text={
          errorText ??
          "Сервер не ответил. Проверьте, что бэкенд запущен на localhost:3333, и обновите страницу."
        }
        actionLabel={onRetry ? "Попробовать снова" : undefined}
        onAction={onRetry}
      />
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        title={emptyTitle}
        text={emptyText}
        actionLabel={emptyActionLabel}
        actionTo={emptyActionTo}
      />
    );
  }

  return (
    <div className={styles.grid} style={{ "--columns": columns }}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
