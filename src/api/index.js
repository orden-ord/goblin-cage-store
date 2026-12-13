/**
 * Тонкий слой над бэкендом. Никакой библиотеки для запросов не нужно:
 * четыре GET, которые отдают каталог, и два POST для форм.
 */

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

async function request(path, options) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch {
    // fetch падает именно тогда, когда сервер недоступен — это частая ситуация
    // при локальном запуске, поэтому сообщение должно объяснять причину.
    throw new Error(`Нет связи с сервером ${BASE_URL}. Бэкенд запущен?`);
  }

  if (!response.ok) {
    throw new Error(`Сервер ответил ${response.status} на запрос ${path}`);
  }

  return response.json();
}

const jsonPost = (body) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const API_URL = BASE_URL;

/** Абсолютный адрес картинки: бэкенд раздаёт их из своей папки public. */
export const imageUrl = (path) => (path?.startsWith("http") ? path : `${BASE_URL}${path}`);

export const api = {
  getCategories: () => request("/categories/all"),
  getProducts: () => request("/products/all"),
  /** Возвращает { category, data } либо { status: "ERR" } для пустой категории. */
  getCategoryById: (id) => request(`/categories/${id}`),
  /** Бэкенд отдаёт массив даже для одного товара — разворачиваем на месте. */
  getProductById: (id) =>
    request(`/products/${id}`).then((data) => (Array.isArray(data) ? data[0] : data)),

  sendOrder: (payload) => request("/order/send", jsonPost(payload)),
  sendSaleRequest: (payload) => request("/sale/send", jsonPost(payload)),
};
