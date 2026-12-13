/** Форматирование цен и расчёт скидки. */

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 0,
});

/** 14900 -> "14 900 ₽". Нечисло превращаем в прочерк, а не в «не число». */
export function formatPrice(value) {
  const number = Number(value);
  if (value == null || !Number.isFinite(number)) return "—";
  return `${priceFormatter.format(Math.round(number))} ₽`;
}

/** Обычная цена и цена со скидкой: бэкенд хранит их в двух полях. */
export function getPrices(product) {
  const regular = Number(product?.price) || 0;
  const discounted = product?.discont_price != null ? Number(product.discont_price) : null;
  const hasDiscount = discounted != null && discounted < regular;
  return {
    current: hasDiscount ? discounted : regular,
    old: hasDiscount ? regular : null,
    hasDiscount,
  };
}

/** Процент скидки, округлённый вниз: 17500 -> 14900 = 15% */
export function getDiscountPercent(product) {
  const { old, current, hasDiscount } = getPrices(product);
  if (!hasDiscount || !old) return 0;
  return Math.round(((old - current) / old) * 100);
}

export const deliveryPrice = 490;
export const freeDeliveryFrom = 15000;

/** Русские склонения: 1 позиция / 2 позиции / 5 позиций. */
export function pluralRu(count, forms) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

export const positions = (count) =>
  `${count} ${pluralRu(count, ["позиция", "позиции", "позиций"])}`;

export const productsWord = (count) =>
  `${count} ${pluralRu(count, ["товар", "товара", "товаров"])}`;

export const categoriesWord = (count) =>
  `${count} ${pluralRu(count, ["категория", "категории", "категорий"])}`;

export function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}
