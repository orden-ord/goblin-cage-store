import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { selectCartCount } from "../../store/cartSlice";
import Logo from "../Logo";
import Icon from "../Icon";
import styles from "./Header.module.css";

const links = [
  { to: "/", label: "Лавка", no: "01", end: true },
  { to: "/categories", label: "Категории", no: "02" },
  { to: "/products", label: "Каталог", no: "03" },
  { to: "/sale", label: "Скидки", no: "04" },
];

export default function Header() {
  const count = useAppSelector(selectCartCount);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Основная навигация">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.tag} aria-label={`Корзина, товаров: ${count}`}>
            <span className={styles.hole} aria-hidden="true" />
            <Icon name="cart" size={17} className={styles.tagIcon} />
            <span className={styles.tagLabel}>Корзина</span>
            <span className={styles.tagCount}>{count > 0 ? count : "0"}</span>
          </Link>

          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {/* вывеска лавки под шапкой — как грифельная доска у входа */}
      <div className={styles.board}>
        <div className={`container ${styles.boardInner}`}>
          <span>Владивосток, Гоблинский переулок</span>
          <span className={styles.dot} aria-hidden="true">·</span>
          <span>ежедневно 10:00 — 20:00</span>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobile}>
          <nav className={styles.mobileNav} aria-label="Мобильная навигация">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`
                }
              >
                {link.label}
                <Icon name="arrowRight" size={16} />
              </NavLink>
            ))}
          </nav>

          <div className={styles.mobileBoard}>
            <span>Владивосток · Гоблинский переулок, 4</span>
            <span>ежедневно 10:00 — 20:00</span>
          </div>
        </div>
      )}
    </header>
  );
}
