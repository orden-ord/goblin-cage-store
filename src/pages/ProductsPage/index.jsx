import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProducts } from "../../store/productsSlice";
import { useProductFilters } from "../../hooks/useProductFilters";
import { positions } from "../../utils/format";
import PageHeader from "../../components/PageHeader";
import Filters from "../../components/Filters";
import ProductList from "../../components/ProductList";
import styles from "./ProductsPage.module.css";

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  const { products, productsStatus } = useAppSelector((state) => state.products);
  const { values, filtered, onChange, onReset } = useProductFilters(products);

  useEffect(() => {
    if (productsStatus === "idle") dispatch(fetchProducts());
  }, [dispatch, productsStatus]);

  return (
    <div className={styles.page}>
      <div className="container">
        <PageHeader
          kicker="каталог"
          title="Всё, что стоит в лавке"
          description="Клетки, замки, цепи, эликсиры и сувениры."
          meta={productsStatus === "succeeded" ? positions(products.length) : null}
        />

        {productsStatus !== "failed" && (
          <Filters
            values={values}
            onChange={onChange}
            onReset={onReset}
            total={filtered.length}
          />
        )}

        <ProductList
          products={filtered}
          status={productsStatus}
          onRetry={() => dispatch(fetchProducts())}
          columns={4}
          emptyTitle="Ничего не нашлось"
          emptyText="Под такие условия ничего не подошло. Попробуйте изменить фильтры."
          emptyActionLabel="Сбросить фильтры"
          emptyActionTo="/products"
        />

        <div className={styles.bottomSpacer} />
      </div>
    </div>
  );
}
