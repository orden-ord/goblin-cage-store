import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchCategories, fetchProducts } from "../../store/productsSlice";
import { getDiscountPercent } from "../../utils/format";
import HeroSection from "../../components/HeroSection";
import SectionTitle from "../../components/SectionTitle";
import CategoryList from "../../components/CategoryList";
import ProductCard from "../../components/ProductCard";
import ContactBlock from "../../components/ContactBlock";
import Skeleton from "../../components/Skeleton";
import Button from "../../components/Button";
import styles from "./HomePage.module.css";

const rules = [
  { no: "01", title: "Дуб и латунь", text: "Каркас из дуба, углы и замки — литая латунь." },
  { no: "02", title: "Сборка и доставка", text: "Привозим собранными и устанавливаем на месте." },
  { no: "03", title: "14 дней на возврат", text: "Принимаем назад, если товар не повреждён." },
  { no: "04", title: "Доставка по городу", text: "На следующий день после заказа. Самовывоз — в день заказа." },
];

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { categories, products, categoriesStatus, productsStatus } = useAppSelector(
    (state) => state.products,
  );

  useEffect(() => {
    if (categoriesStatus === "idle") dispatch(fetchCategories());
    if (productsStatus === "idle") dispatch(fetchProducts());
  }, [dispatch, categoriesStatus, productsStatus]);

  const counts = useMemo(
    () =>
      products.reduce((acc, product) => {
        acc[product.categoryId] = (acc[product.categoryId] ?? 0) + 1;
        return acc;
      }, {}),
    [products],
  );

  const saleProducts = useMemo(
    () => products.filter((product) => getDiscountPercent(product) > 0),
    [products],
  );

  return (
    <div className={styles.page}>
      <HeroSection categories={categories.length} products={products.length} />

      <section className={styles.index}>
        <div className="container">
          <SectionTitle
            no="01"
            title="Категории"
            linkLabel="Все категории"
            linkTo="/categories"
          />
          <CategoryList
            categories={categories}
            counts={counts}
            status={categoriesStatus}
            onRetry={() => dispatch(fetchCategories())}
          />
        </div>
      </section>

      <section className={styles.sale}>
        <div className="container">
          <SectionTitle
            no="02"
            title="Скидки"
            linkLabel="Все скидки"
            linkTo="/sale"
          />
        </div>

        <div className="container">
          {productsStatus === "failed" ? (
            <div className={styles.saleError}>
              <p>Скидки не загрузились — сервер не ответил.</p>
              <Button variant="secondary" size="sm" onClick={() => dispatch(fetchProducts())}>
                Повторить
              </Button>
            </div>
          ) : productsStatus === "succeeded" ? (
            <div className={styles.rail}>
              {saleProducts.map((product, index) => (
                <div key={product.id} className={styles.railItem}>
                  <ProductCard product={product} index={index} />
                </div>
              ))}
            </div>
          ) : (
            <Skeleton count={4} />
          )}
        </div>
      </section>

      <section className={styles.rules}>
        <div className={`container ${styles.rulesInner}`}>
          <div className={styles.rulesHead}>
            <h2 className={styles.rulesTitle}>Условия покупки</h2>
          </div>

          <ol className={styles.rulesList}>
            {rules.map((rule) => (
              <li key={rule.no} className={styles.rule}>
                <span className={styles.ruleNo}>{rule.no}</span>
                <h3 className={styles.ruleTitle}>{rule.title}</h3>
                <p className={styles.ruleText}>{rule.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBlock />
    </div>
  );
}
