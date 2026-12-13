import { createSlice } from "@reduxjs/toolkit";
import { deliveryPrice, freeDeliveryFrom, getPrices } from "../utils/format";

/**
 * Ключ версионирован: в прошлой версии сайта корзина хранилась под тем же
 * именем, но с другой структурой, и старые записи ломали подсчёт суммы.
 */
const STORAGE_KEY = "gcs:cart:v2";
const LEGACY_KEYS = ["gcs:cart"];

/** Запись корзины считается годной, только если у неё есть всё для чека. */
function isValidItem(item) {
  return (
    item != null &&
    typeof item === "object" &&
    Number.isFinite(Number(item.id)) &&
    typeof item.title === "string" &&
    item.title.trim().length > 0 &&
    Number.isFinite(Number(item.price)) &&
    Number(item.price) >= 0 &&
    typeof item.image === "string" &&
    item.image.length > 0 &&
    Number.isFinite(Number(item.qty)) &&
    Number(item.qty) > 0
  );
}

/** Приводит сохранённые данные к рабочему виду и выбрасывает мусор. */
export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return [];

  return raw.filter(isValidItem).map((item) => ({
    id: Number(item.id),
    title: item.title,
    price: Number(item.price),
    image: item.image,
    qty: Math.min(99, Math.max(1, Math.round(Number(item.qty)))),
  }));
}

function readCart() {
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
    const raw = localStorage.getItem(STORAGE_KEY);
    return sanitizeCart(raw ? JSON.parse(raw) : []);
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeCart(items)));
  } catch {
    /* приватный режим — просто не сохраняем */
  }
}

/**
 * Корзина хранит снимок товара (название, цену, картинку), а не только id:
 * так она восстанавливается из localStorage без повторного запроса к API.
 */
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: readCart(),
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      if (!product?.id) return;

      const { current } = getPrices(product);
      if (!Number.isFinite(current) || current <= 0) return;

      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.qty = Math.min(99, existing.qty + 1);
        return;
      }

      state.items.push({
        id: product.id,
        title: product.title,
        price: current,
        image: product.image,
        qty: 1,
      });
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setQuantity(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (!item) return;

      const next = Math.round(Number(qty));
      if (!Number.isFinite(next) || next <= 0) {
        state.items = state.items.filter((entry) => entry.id !== id);
        return;
      }
      item.qty = Math.min(99, next);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions;

/* ------------------------------------------------------------- селекторы */

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.qty, 0);
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);

export const selectCartDelivery = (state) => {
  const subtotal = selectCartSubtotal(state);
  if (subtotal === 0) return 0;
  return subtotal >= freeDeliveryFrom ? 0 : deliveryPrice;
};

export const selectCartTotal = (state) => selectCartSubtotal(state) + selectCartDelivery(state);
export const selectIsInCart = (id) => (state) => state.cart.items.some((item) => item.id === id);

export default cartSlice.reducer;
