import { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "../../api";
import Icon from "../Icon";
import styles from "./SaleForm.module.css";

/**
 * Заявка на купон — вторая форма проекта, тоже на react-hook-form.
 * Отправляется на POST /sale/send.
 */
export default function SaleForm({ tone = "light" }) {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched", defaultValues: { email: "" } });

  const onSubmit = async (values) => {
    setFailed(false);
    try {
      await api.sendSaleRequest({ email: values.email, source: "footer" });
      setSent(true);
      reset();
    } catch {
      setFailed(true);
    }
  };

  if (sent) {
    return (
      <p className={`${styles.done} ${styles[tone]}`}>
        <Icon name="check" size={16} />
        Купон отправлен. Проверьте почту.
      </p>
    );
  }

  return (
    <form className={`${styles.form} ${styles[tone]}`} onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className={styles.field}>
        <span className={styles.label}>Купон на первую покупку</span>
        <span className={styles.row}>
          <input
            type="email"
            placeholder="Ваша почта"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            {...register("email", {
              required: true,
              pattern: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,
            })}
          />
          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? "…" : "Получить"}
          </button>
        </span>
      </label>
      {errors.email && <span className={styles.error}>Проверьте адрес почты</span>}
      {failed && <span className={styles.error}>Сервер недоступен. Попробуйте ещё раз.</span>}
    </form>
  );
}
