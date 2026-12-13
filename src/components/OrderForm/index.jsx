import { useForm } from "react-hook-form";
import Button from "../Button";
import Icon from "../Icon";
import styles from "./OrderForm.module.css";

/**
 * Форма оформления. Вся валидация — на react-hook-form:
 * правила описаны рядом с полем, ошибки появляются после касания или отправки.
 */
export default function OrderForm({ onSubmit, submitting = false }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "",
      address: "",
      comment: "",
      delivery: "courier",
      payment: "cash",
      consent: false,
    },
  });

  const delivery = watch("delivery");
  const busy = submitting || isSubmitting;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.grid}>
        <label className={`${styles.field} ${errors.name ? styles.invalid : ""}`}>
          <span className={styles.label}>Имя</span>
          <input
            type="text"
            placeholder="Как к вам обращаться"
            autoComplete="name"
            {...register("name", {
              required: "Введите имя",
              minLength: { value: 2, message: "Слишком коротко" },
            })}
          />
          {errors.name && <span className={styles.error}>{errors.name.message}</span>}
        </label>

        <label className={`${styles.field} ${errors.phone ? styles.invalid : ""}`}>
          <span className={styles.label}>Телефон</span>
          <input
            type="tel"
            placeholder="+7 900 000-00-00"
            autoComplete="tel"
            {...register("phone", {
              required: "Укажите телефон",
              pattern: {
                value: /^\+?[\d\s()-]{10,20}$/,
                message: "Формат: +7 900 000-00-00",
              },
            })}
          />
          {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
        </label>

        <label className={`${styles.field} ${errors.email ? styles.invalid : ""}`}>
          <span className={styles.label}>Почта</span>
          <input
            type="email"
            placeholder={"you@example.ru"}
            autoComplete="email"
            {...register("email", {
              required: "Укажите почту",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,
                message: "Проверьте адрес",
              },
            })}
          />
          {errors.email && <span className={styles.error}>{errors.email.message}</span>}
        </label>

        <label className={`${styles.field} ${errors.city ? styles.invalid : ""}`}>
          <span className={styles.label}>Город</span>
          <input
            type="text"
            placeholder="Например, Владивосток"
            autoComplete="address-level2"
            {...register("city", { required: "Укажите город" })}
          />
          {errors.city && <span className={styles.error}>{errors.city.message}</span>}
        </label>

        {delivery === "courier" && (
          <label className={`${styles.field} ${styles.wide} ${errors.address ? styles.invalid : ""}`}>
            <span className={styles.label}>Адрес</span>
            <input
              type="text"
              placeholder="Улица, дом, квартира"
              autoComplete="street-address"
              {...register("address", {
                required: "Укажите адрес",
                minLength: { value: 5, message: "Уточните адрес" },
              })}
            />
            {errors.address && <span className={styles.error}>{errors.address.message}</span>}
          </label>
        )}

        <label className={`${styles.field} ${styles.wide}`}>
          <span className={styles.label}>
            Комментарий <span className={styles.optional}>необязательно</span>
          </span>
          <textarea rows="3" placeholder="Код домофона, удобное время" {...register("comment")} />
        </label>
      </div>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Доставка</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="courier" {...register("delivery")} />
            <span className={styles.optionBody}>
              <Icon name="truck" size={18} />
              <span>
                Курьером
                <small>1–2 дня</small>
              </span>
            </span>
          </label>
          <label className={styles.option}>
            <input type="radio" value="pickup" {...register("delivery")} />
            <span className={styles.optionBody}>
              <Icon name="pin" size={18} />
              <span>
                Самовывоз
                <small>из лавки сегодня</small>
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Оплата</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="cash" {...register("payment")} />
            <span className={styles.optionBody}>
              <Icon name="cart" size={18} />
              <span>
                При получении
                <small>наличные или карта</small>
              </span>
            </span>
          </label>
          <label className={styles.option}>
            <input type="radio" value="card" {...register("payment")} />
            <span className={styles.optionBody}>
              <Icon name="shield" size={18} />
              <span>
                Онлайн
                <small>ссылка на оплату</small>
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <label className={`${styles.consent} ${errors.consent ? styles.invalid : ""}`}>
        <input
          type="checkbox"
          {...register("consent", { required: "Нужно согласие на обработку данных" })}
        />
        <span className={styles.box} aria-hidden="true">
          <Icon name="check" size={12} strokeWidth={2.6} />
        </span>
        <span>Согласен на обработку персональных данных</span>
      </label>
      {errors.consent && <span className={styles.error}>{errors.consent.message}</span>}

      <div className={styles.actions}>
        <Button type="submit" size="lg" iconRight="arrowRight" disabled={busy}>
          {busy ? "Отправляем…" : "Подтвердить заказ"}
        </Button>
        <p className={styles.hint}>Оплата при получении. Ничего не спишется сейчас.</p>
      </div>
    </form>
  );
}
