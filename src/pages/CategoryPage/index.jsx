import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchCategory } from "../../store/productsSlice";
import { useProductFilters } from "../../hooks/useProductFilters";
import { positions } from "../../utils/format";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageHeader from "../../components/PageHeader";
import Filters from "../../components/Filters";
import ProductList from "../../components/ProductList";
import EmptyState from "../../components/EmptyState";
import styles from "./CategoryPage.module.css";

export default function CategoryPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { category, categoryProducts, categoryStatus, error } = useAppSelector(
    (state) => state.products,
  );
  const { values, filtered, onChange, onReset } = useProductFilters(categoryProducts);

  useEffect(() => {
    dispatch(fetchCategory(id));
  }, [dispatch, id]);

  const loading = categoryStatus === "loading";
  // Бэкенд отвечает "empty category" и "wrong id" — это разные ситуации.
  // Всё остальное — проблема связи, и её нужно показывать как ошибку, а не как пустоту.
  const isEmptyCategory = categoryStatus === "failed" && error === "empty category";
  const isNotFound = categoryStatus === "failed" && error === "wrong id";
  const isNetworkError = categoryStatus === "failed" && !isEmptyCategory && !isNotFound;

  if (isEmptyCategory || isNotFound) {
    return (
      <div className={styles.page}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Лавка", to: "/" },
              { label: "Категории", to: "/categories" },
              { label: category?.title ?? "Категория" },
            ]}
          />
          <PageHeader
            kicker="категория"
            title={isNotFound ? "Такой категории нет" : "Товаров нет"}
          />
          <EmptyState
            title={isNotFound ? "Раздел не найден" : "В этой категории пока нет товаров"}
            text={
              isNotFound
                ? "Возможно, ссылка устарела. Откройте список категорий."
                : "В этом разделе пока нет товаров."
            }
            actionLabel="Все категории"
            actionTo="/categories"
          />
          <div className={styles.bottomSpacer} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Лавка", to: "/" },
            { label: "Категории", to: "/categories" },
            { label: category?.title ?? "Категория" },
          ]}
        />

        <PageHeader
          kicker="категория"
          title={loading || !category ? "Загрузка" : category.title}
          description={
            isNetworkError
              ? "Не удалось получить товары категории."
              : "Все товары раздела. Фильтры работают так же, как в каталоге."
          }
          meta={!loading && !isNetworkError ? positions(categoryProducts.length) : null}
        />

        {!isNetworkError && (
          <Filters values={values} onChange={onChange} onReset={onReset} total={filtered.length} />
        )}

        <ProductList
          products={filtered}
          status={categoryStatus}
          onRetry={() => dispatch(fetchCategory(id))}
          errorTitle="Товары категории не загрузились"
          columns={4}
          emptyTitle="Под фильтры ничего не подошло"
          emptyText="Попробуйте изменить условия."
          emptyActionLabel="Сбросить фильтры"
          emptyActionTo={`/categories/${id}`}
        />

        <div className={styles.bottomSpacer} />
      </div>
    </div>
  );
}
