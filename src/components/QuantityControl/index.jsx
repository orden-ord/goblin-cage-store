import Icon from "../Icon";
import styles from "./QuantityControl.module.css";

/** Счётчик количества: − / число / +. Работает и с клавиатуры. */
export default function QuantityControl({ value, onChange, min = 1, max = 99, size = "md" }) {
  const set = (next) => onChange(Math.min(max, Math.max(min, Math.trunc(next))));

  return (
    <div className={`${styles.control} ${styles[size]}`}>
      <button
        type="button"
        className={styles.button}
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label="Уменьшить количество"
      >
        <Icon name="minus" size={14} />
      </button>

      <input
        className={styles.input}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label="Количество"
        onChange={(event) => {
          const next = Number(event.target.value);
          if (!Number.isNaN(next)) set(next);
        }}
      />

      <button
        type="button"
        className={styles.button}
        onClick={() => set(value + 1)}
        disabled={value >= max}
        aria-label="Увеличить количество"
      >
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
}
