import { Link } from "react-router-dom";
import Icon from "../Icon";
import styles from "./Button.module.css";

/**
 * Кнопка. Если передан `to` — рендерится ссылкой, если `href` — обычной ссылкой,
 * иначе кнопкой. Так один компонент закрывает все кнопки в интерфейсе.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  to,
  href,
  type = "button",
  fullWidth = false,
  className = "",
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} size={size === "sm" ? 15 : 18} />}
      <span className={styles.label}>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 15 : 18} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
