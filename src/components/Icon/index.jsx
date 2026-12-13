import styles from "./Icon.module.css";

/**
 * Набор иконок лавки. Все рисунки нарисованы в одной сетке 24×24,
 * обводка 1.7 — поэтому интерфейс выглядит собранным, а не склеенным
 * из разных наборов.
 */
const paths = {
  arrowRight: <path d="M4 12h15M13.5 6.5 20 12l-6.5 5.5" />,
  arrowLeft: <path d="M20 12H5M10.5 6.5 4 12l6.5 5.5" />,
  cart: (
    <>
      <path d="M3 4h2.2l2.1 10.4a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20 7.4H6" />
      <circle cx="9.2" cy="19.4" r="1.3" />
      <circle cx="17.2" cy="19.4" r="1.3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.6 15.6 4.2 4.2" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5.5v13M5.5 12h13" />,
  minus: <path d="M5.5 12h13" />,
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  chevronRight: <path d="m10 5.5 6.5 6.5L10 18.5" />,
  check: <path d="m5 12.6 4.6 4.6L19 6.8" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  trash: <path d="M4.5 6.8h15M9 6.8V4.6h6v2.2M6.5 6.8 7.6 20h8.8l1.1-13.2M10.2 10.6v5.6M13.8 10.6v5.6" />,
  truck: (
    <>
      <path d="M2.5 6.5h10.8v9.2H2.5zM13.3 10h3.4l3.3 3v2.7h-6.7z" />
      <circle cx="6.4" cy="17.6" r="1.6" />
      <circle cx="16.6" cy="17.6" r="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.4 19 6v5.4c0 4.3-2.9 7.4-7 9.2-4.1-1.8-7-4.9-7-9.2V6Z" />
      <path d="m9 11.8 2.2 2.2 4-4.1" />
    </>
  ),
  flask: (
    <>
      <path d="M8.5 3.5h7M10 3.5v5L5.4 16.4A2.6 2.6 0 0 0 7.7 20h8.6a2.6 2.6 0 0 0 2.3-3.6L14 8.5v-5" />
      <path d="M7.4 14.5h9.2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  phone: <path d="M6.2 3.6h3l1.5 4-2 1.4a11.5 11.5 0 0 0 5.3 5.3l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.2 5.8a2 2 0 0 1 2-2.2Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.4V12l3.2 2" />
    </>
  ),
  cage: (
    <>
      <path d="M5 12 12 7.5 19 12" />
      <rect x="6" y="12" width="12" height="9.5" />
      <path d="M9.5 12v9.5M12 12v9.5M14.5 12v9.5" />
    </>
  ),
  star: <path d="m12 3.8 2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.9Z" />,
  sort: <path d="M4 7h16M6.5 12h11M9.5 17h5" />,
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.8" cy="7.2" r="1" />
    </>
  ),
  telegram: <path d="M21 4.5 2.8 11.7l5.4 1.8 1.8 5.9 3.2-3.6 4.1 3 3.7-14.3ZM8.2 13.5l8-4.6-5.8 6.2" />,
};

export default function Icon({ name, size = 20, strokeWidth = 1.7, className = "" }) {
  return (
    <svg
      className={`${styles.icon} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] ?? null}
    </svg>
  );
}
