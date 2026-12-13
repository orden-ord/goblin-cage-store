import { Link } from "react-router-dom";
import Button from "../../components/Button";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={`container ${styles.page}`}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.text}>
        Возможно, адрес изменился или страница была удалена.
        
      </p>
      <div className={styles.actions}>
        <Button to="/" size="lg" iconRight="arrowRight">
          На главную
        </Button>
        <Link to="/products" className={styles.link}>
          В каталог
        </Link>
      </div>
    </div>
  );
}
