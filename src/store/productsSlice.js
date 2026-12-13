import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api";

/**
 * Каталог: категории, все товары, товары категории и один товар.
 * Каждая сущность хранит свой статус, чтобы страница показывала
 * скелетон только там, где действительно чего-то ждёт.
 */

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  return api.getCategories();
});

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  return api.getProducts();
});

export const fetchCategory = createAsyncThunk(
  "products/fetchCategory",
  async (id, { rejectWithValue, getState }) => {
    const data = await api.getCategoryById(id);

    if (data?.status === "ERR") {
      // Бэкенд отвечает «empty category» и для пустой, и для несуществующей полки.
      // Различаем их по списку категорий, чтобы не писать «нет товаров» про раздел,
      // которого никогда не было.
      let categories = getState().products.categories;
      if (!categories.length) {
        categories = await api.getCategories();
      }
      const exists = categories.some((category) => String(category.id) === String(id));
      return rejectWithValue(exists ? "empty category" : "wrong id");
    }

    return data;
  },
);

export const fetchProduct = createAsyncThunk("products/fetchProduct", async (id, { rejectWithValue }) => {
  const data = await api.getProductById(id);
  if (!data || data.status === "ERR") {
    return rejectWithValue("Товар не найден");
  }
  return data;
});

const initialState = {
  categories: [],
  categoriesStatus: "idle",

  products: [],
  productsStatus: "idle",

  category: null,
  categoryProducts: [],
  categoryStatus: "idle",

  product: null,
  productStatus: "idle",

  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    resetProduct(state) {
      state.product = null;
      state.productStatus = "idle";
    },
    resetCategory(state) {
      state.category = null;
      state.categoryProducts = [];
      state.categoryStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = "succeeded";
        state.categories = action.payload ?? [];
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.error = action.error.message;
      })

      .addCase(fetchProducts.pending, (state) => {
        state.productsStatus = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productsStatus = "succeeded";
        state.products = action.payload ?? [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.productsStatus = "failed";
        state.error = action.error.message;
      })

      .addCase(fetchCategory.pending, (state) => {
        state.categoryStatus = "loading";
        state.category = null;
        state.categoryProducts = [];
      })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.categoryStatus = "succeeded";
        state.category = action.payload.category;
        state.categoryProducts = action.payload.data ?? [];
      })
      .addCase(fetchCategory.rejected, (state, action) => {
        state.categoryStatus = "failed";
        state.error = action.payload ?? action.error.message;
      })

      .addCase(fetchProduct.pending, (state) => {
        state.productStatus = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.productStatus = "succeeded";
        state.product = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.productStatus = "failed";
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { resetProduct, resetCategory } = productsSlice.actions;
export default productsSlice.reducer;
