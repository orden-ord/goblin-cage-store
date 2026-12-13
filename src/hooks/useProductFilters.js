import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getDiscountPercent, getPrices } from "../utils/format";

const DEFAULTS = {
  search: "",
  min: "",
  max: "",
  onlyDiscount: false,
  sort: "default",
};

/**
 * Фильтры каталога живут в адресной строке: ссылку можно переслать,
 * а кнопки «назад/вперёд» работают как ожидается.
 */
export function useProductFilters(products = []) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(
    () => ({
      search: params.get("q") ?? DEFAULTS.search,
      min: params.get("min") ?? DEFAULTS.min,
      max: params.get("max") ?? DEFAULTS.max,
      onlyDiscount: params.get("sale") === "1",
      sort: params.get("sort") ?? DEFAULTS.sort,
    }),
    [params],
  );

  const filtered = useMemo(() => {
    const query = values.search.trim().toLowerCase();
    const min = values.min === "" ? null : Number(values.min);
    const max = values.max === "" ? null : Number(values.max);

    const result = products.filter((product) => {
      const { current } = getPrices(product);
      if (min != null && !Number.isNaN(min) && current < min) return false;
      if (max != null && !Number.isNaN(max) && current > max) return false;
      if (values.onlyDiscount && getDiscountPercent(product) === 0) return false;
      if (query && !product.title.toLowerCase().includes(query)) return false;
      return true;
    });

    const sorters = {
      "price-asc": (a, b) => getPrices(a).current - getPrices(b).current,
      "price-desc": (a, b) => getPrices(b).current - getPrices(a).current,
      title: (a, b) => a.title.localeCompare(b.title, "ru"),
    };

    return sorters[values.sort] ? [...result].sort(sorters[values.sort]) : result;
  }, [products, values]);

  const onChange = (next) => {
    const search = new URLSearchParams();
    if (next.search) search.set("q", next.search);
    if (next.min !== "") search.set("min", next.min);
    if (next.max !== "") search.set("max", next.max);
    if (next.onlyDiscount) search.set("sale", "1");
    if (next.sort !== "default") search.set("sort", next.sort);
    setParams(search, { replace: true });
  };

  const onReset = () => setParams(new URLSearchParams(), { replace: true });

  return { values, filtered, onChange, onReset };
}
