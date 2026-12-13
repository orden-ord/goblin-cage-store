import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProducts } from "../../store/productsSlice";
import { useProductFilters } from "../../hooks/useProductFilters";
import { getDiscountPercent, positions } from "../../utils/format";
import PageHeader from "../../components/PageHeader";
import Filters from "../../components/Filters";
import ProductList from "../../components/ProductList";
import styles from "./SalePage.module.css";

export default function SalePage() {
  const dispatch = useAppDispatch();
  const { products, productsStatus } = useAppSelector((state) => state.products);
  const { values, filtered, onChange, onReset } = useProductFilters(products);

  useEffect(() => {
    if (productsStatus === "idle") dispatch(fetchProducts());
  }, [dispatch, productsStatus]);

  const saleProducts = useMemo(
    () => products.filter((product) => getDiscountPercent(product) > 0),
    [products],
  );

  const visible = useMemo(
    () => filtered.filter((product) => getDiscountPercent(product) > 0),
    [filtered],
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <PageHeader
          kicker="распродажа"
          title="Скидки"
          description="Скидка уже в цене."
          meta={productsStatus === "succeeded" ? positions(saleProducts.length) : null}
        />

        {productsStatus !== "failed" && (
          <Filters
            values={values}
            onChange={onChange}
            onReset={onReset}
            total={visible.length}
            showDiscount={false}
          />
        )}

        <ProductList
          products={visible}
          status={productsStatus}
          onRetry={() => dispatch(fetchProducts())}
          columns={4}
          emptyTitle="Скидок нет"
          emptyText="Сейчас скидок нет. Загляните позже."
          emptyActionLabel="В каталог"
          emptyActionTo="/products"
        />

        <div className={styles.bottomSpacer} />
      </div>
    </div>
  );
}
