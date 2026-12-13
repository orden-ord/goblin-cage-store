import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer, { saveCart } from "./cartSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

/**
 * Одна подписка на всё хранилище: корзина сохраняется в localStorage
 * при каждом изменении, не мешая остальным слайсам.
 */
let previousCart = store.getState().cart.items;
store.subscribe(() => {
  const items = store.getState().cart.items;
  if (items !== previousCart) {
    previousCart = items;
    saveCart(items);
  }
});
