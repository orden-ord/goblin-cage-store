import { Link } from "react-router-dom";
import Button from "../Button";
import { categoriesWord, positions } from "../../utils/format";
import mascot from "../../assets/images/mascot-hero.png";
import styles from "./HeroSection.module.css";

/**
 * Первый экран — разворот торговой книги: крупный набор слева,
 * фотопластина с ярлыком справа, под ними мерная лента.
 */
export default function HeroSection({ categories = 0, products = 0 }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Владивосток · с 2025</p>

          <h1 className={styles.title}>
            <span className={styles.titleTop}>Клетки,</span>
            <span className={styles.titleBottom}>замки и цепи</span>
          </h1>

          <p className={styles.lede}>
            Дубовые клетки, латунные замки и цепи.
            Изготавливаем вручную, доставляем по Владивостоку.
          </p>

          <div className={styles.actions}>
            <Button to="/products" size="lg" iconRight="arrowRight">
              Смотреть каталог
            </Button>
            <Link to="/sale" className={styles.altLink}>
              Скидки недели
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {products > 0 && (
            <p className={styles.facts}>
              {positions(products)} <span>·</span> {categoriesWord(categories)}
            </p>
          )}
        </div>

        <figure className={styles.figure}>
          <div className={styles.plate}>
            <img
              src={mascot}
              alt="Дмитрий, владелец лавки, рядом с клеткой"
              width="1035"
              height="712"
            />
            <span className={styles.plateName}>Дмитрий, владелец лавки</span>
          </div>

          <figcaption className={styles.tag}>
            <span className={styles.tagHole} aria-hidden="true" />
            <span className={styles.tagYear}>2025</span>
            <span className={styles.tagText}>год основания</span>
          </figcaption>
        </figure>
      </div>

      <div className={styles.ruler} aria-hidden="true">
        <div className="container">
          <div className={styles.rulerInner}>
            <span className={styles.rulerScale} />
          </div>
        </div>
      </div>
    </section>
  );
}
