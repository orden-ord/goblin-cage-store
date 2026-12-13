import { Link } from "react-router-dom";
import Logo from "../Logo";
import Icon from "../Icon";
import SaleForm from "../SaleForm";
import styles from "./Footer.module.css";

/** Подвал как чек: пунктирный отрыв, позиции столбцом, итог внизу. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.lead}>
          <Logo tone="dark" />
          <p className={styles.about}>
            Клетки, замки, цепи и эликсиры.
            Работаем с 2025 года.
          </p>
          <SaleForm tone="dark" />
        </div>

        <nav className={styles.col} aria-label="Разделы">
          <h2 className={styles.title}>разделы</h2>
          <ul className={styles.list}>
            <li><Link to="/">Лавка</Link></li>
            <li><Link to="/categories">Категории</Link></li>
            <li><Link to="/products">Каталог</Link></li>
            <li><Link to="/sale">Скидки</Link></li>
            <li><Link to="/cart">Корзина</Link></li>
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.title}>лавка</h2>
          <ul className={`${styles.list} ${styles.plain}`}>
            <li><Icon name="pin" size={14} /><span>Владивосток, Гоблинский переулок</span></li>
            <li><Icon name="phone" size={14} /><a href="tel:+74230000000">+7 (423) 000-00-00</a></li>
            <li><Icon name="clock" size={14} /><span>ежедневно, 10:00 — 20:00</span></li>
          </ul>

          <div className={styles.socials}>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <Icon name="instagram" size={17} />
            </a>
            <a href="https://t.me" aria-label="Telegram" target="_blank" rel="noreferrer">
              <Icon name="telegram" size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.base}>
        <div className={`container ${styles.baseInner}`}>
          <span>© {year} Goblin Cage Store · Владивосток</span>
          <span className={styles.tech}>React · Redux Toolkit · react-router-dom · react-hook-form</span>
        </div>
      </div>
    </footer>
  );
}
