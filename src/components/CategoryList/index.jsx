import { useState } from "react";
import CategoryItem from "../CategoryItem";
import { imageUrl } from "../../api";
import styles from "./CategoryList.module.css";

/**
 * Указатель категорий: строки с номерами, а картинка раздела появляется
 * рядом с курсором. Такой список читается как оглавление, а не как плитка.
 */
export default function CategoryList({ categories = [], counts = {}, status = "succeeded", onRetry }) {
  const [preview, setPreview] = useState(null);

  const handleEnter = (category, event) => {
    const box = event.currentTarget.closest("ol")?.getBoundingClientRect();
    if (!box) return;
    setPreview({
      id: category.id,
      image: category.image,
      title: category.title,
      x: event.clientX - box.left,
      y: event.clientY - box.top,
    });
  };

  if (status === "loading" || status === "idle") {
    return (
      <div className={styles.skeleton} aria-hidden="true">
        {[0, 1, 2, 3].map((row) => (
          <span key={row} className={styles.skeletonRow} />
        ))}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className={styles.note}>
        <span>Разделы не загрузились — сервер не ответил.</span>
        {onRetry && (
          <button type="button" className={styles.retry} onClick={onRetry}>
            Повторить
          </button>
        )}
      </div>
    );
  }

  if (!categories.length) {
    return <div className={styles.note}>В лавке пока нет разделов.</div>;
  }

  return (
    <div className={styles.wrap}>
      <ol className={styles.list}>
        {categories.map((category, index) => (
          <CategoryItem
            key={category.id}
            category={category}
            count={counts[category.id]}
            index={index}
            onEnter={handleEnter}
            onLeave={() => setPreview(null)}
          />
        ))}
      </ol>

      {preview && (
        <span
          className={styles.preview}
          style={{ left: `${preview.x}px`, top: `${preview.y}px` }}
          aria-hidden="true"
        >
          <img src={imageUrl(preview.image)} alt="" width="260" height="174" />
        </span>
      )}
    </div>
  );
}
