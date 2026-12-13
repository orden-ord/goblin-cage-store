import { useId } from "react";
import Icon from "../Icon";
import { productsWord } from "../../utils/format";
import styles from "./Filters.module.css";

const sortOptions = [
  { value: "default", label: "по умолчанию" },
  { value: "price-asc", label: "сначала дешёвые" },
  { value: "price-desc", label: "сначала дорогие" },
  { value: "title", label: "по названию" },
];

/**
 * Фильтры как строка бланка: только линейки и подписи моноширинным,
 * без панелей и скруглений. Значения живут в адресной строке.
 */
export default function Filters({ values, onChange, onReset, total, showSearch = true, showDiscount = true }) {
  const id = useId();
  const update = (patch) => onChange({ ...values, ...patch });

  return (
    <div className={styles.bar}>
      {showSearch && (
        <label className={styles.search} htmlFor={`${id}-search`}>
          <Icon name="search" size={15} className={styles.searchIcon} />
          <input
            id={`${id}-search`}
            type="search"
            className={`${styles.input} ${styles.searchInput}`}
            placeholder="поиск по названию"
            value={values.search}
            onChange={(event) => update({ search: event.target.value })}
          />
          {values.search && (
            <button
              type="button"
              className={styles.clear}
              aria-label="Очистить поиск"
              onClick={() => update({ search: "" })}
            >
              <Icon name="close" size={12} />
            </button>
          )}
        </label>
      )}

      <div className={styles.field}>
        <span className={styles.label}>цена, ₽</span>
        <div className={styles.range}>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            className={`${styles.input} ${styles.number}`}
            placeholder="от"
            value={values.min}
            onChange={(event) => update({ min: event.target.value })}
            aria-label="Цена от"
          />
          <span className={styles.dash} aria-hidden="true">
            —
          </span>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            className={`${styles.input} ${styles.number}`}
            placeholder="до"
            value={values.max}
            onChange={(event) => update({ max: event.target.value })}
            aria-label="Цена до"
          />
        </div>
      </div>

      {showDiscount && (
        <label className={styles.check}>
          <input
            type="checkbox"
            checked={values.onlyDiscount}
            onChange={(event) => update({ onlyDiscount: event.target.checked })}
          />
          <span className={styles.box} aria-hidden="true">
            <Icon name="check" size={10} strokeWidth={3} />
          </span>
          только со скидкой
        </label>
      )}

      <label className={styles.field}>
        <span className={styles.label}>порядок</span>
        <span className={styles.selectWrap}>
          <select
            className={`${styles.input} ${styles.select}`}
            value={values.sort}
            onChange={(event) => update({ sort: event.target.value })}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" size={13} className={styles.selectArrow} />
        </span>
      </label>

      <div className={styles.tail}>
        <span className={styles.count}>{productsWord(total)}</span>
        <button type="button" className={styles.reset} onClick={onReset}>
          сбросить
        </button>
      </div>
    </div>
  );
}
