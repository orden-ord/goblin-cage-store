import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchCategories, fetchProducts } from "../../store/productsSlice";
import { categoriesWord } from "../../utils/format";
import PageHeader from "../../components/PageHeader";
import CategoryList from "../../components/CategoryList";
import styles from "./CategoriesPage.module.css";

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { categories, categoriesStatus, products } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (categoriesStatus === "idle") dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch, categoriesStatus]);

  const counts = useMemo(
    () =>
      products.reduce((acc, product) => {
        acc[product.categoryId] = (acc[product.categoryId] ?? 0) + 1;
        return acc;
      }, {}),
    [products],
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <PageHeader
          kicker="разделы"
          title="Категории"
          meta={categoriesWord(categories.length)}
        />

        <CategoryList
          categories={categories}
          counts={counts}
          status={categoriesStatus}
          onRetry={() => dispatch(fetchCategories())}
        />
      </div>
    </div>
  );
}
