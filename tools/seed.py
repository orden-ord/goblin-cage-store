"""
Наполняет базу бэкенда ассортиментом лавки.

Код сервера не меняется — только данные: 4 категории и 15 товаров.
Картинки лежат в backend/public и раздаются тем же express.static.
"""
import sqlite3
import os
import json

DB = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                  "backend", "database.sqlite")
NOW = "2026-12-07 10:00:00"

CATEGORIES = [
    (1, "Клетки", "/category_img/cages.jpeg"),
    (2, "Замки и цепи", "/category_img/locks.jpeg"),
    (3, "Эликсиры", "/category_img/elixirs.jpeg"),
    (4, "Сувениры", "/category_img/curios.jpeg"),
]

PRODUCTS = [
    # id, title, price, old price, image, category, description
    (1, "Клетка «Классика»", 17500, 14900, "/product_img/cage-classic.jpeg", 1,
     "Рабочая модель лавки: дуб, восемь прутьев, честная ковка. Стоит на арене с 2016 года и пережила всё, что в неё кидали."),
    (2, "Клетка «ПРАЙМ»", 38900, None, "/product_img/cage-prime.jpeg", 1,
     "Флагман. Латунные накладки, двойной контур, замок с секретом. Собирается вручную, очередь — три недели."),
    (3, "Клетка «ГОН»", 26900, 22400, "/product_img/cage-gon.jpeg", 1,
     "Односкатная крыша, облегчённый каркас, шесть прутьев. Для тех, кто догоняет, а не ждёт."),
    (4, "Клетка «Осадная»", 47500, None, "/product_img/cage-siege.jpeg", 1,
     "Три слоя дуба и железные раскосы. Разбивается ровно один раз — как правило, этого хватает."),
    (5, "Клетка «Хог-стоп»", 19800, None, "/product_img/cage-hogstop.jpeg", 1,
     "Усиленные обручи и рама под удар. Проверено тремя хогами. Четвёртый обычно сверху."),
    (6, "Клетка «Безразмерная»", 39000, 31200, "/product_img/cage-endless.jpeg", 1,
     "Внутри больше, чем снаружи. Перспектива — не ошибка чертежа, а решение."),

    (7, "Замок «Гоблинский»", 4300, None, "/product_img/lock-goblin.jpeg", 2,
     "Шесть штифтов, из которых исправно работают пять. Ключ продаётся отдельно, терпение — ваше."),
    (8, "Замок «Тихий»", 6400, 5600, "/product_img/lock-quiet.jpeg", 2,
     "Без защёлки и без звона. Открывается медленно, закрывается незаметно."),
    (9, "Цепь «Корабельная»", 13400, 11500, "/product_img/chain-ship.jpeg", 2,
     "Двадцать восемь звеньев, полтора килограмма. Держит то, что не должно уплыть."),
    (10, "Цепь «Латунная»", 7900, None, "/product_img/chain-brass.jpeg", 2,
     "Тонкая, но злая. Патинируется со временем и становится только убедительнее."),

    (11, "Эликсир «Самогон»", 2900, None, "/product_img/elixir-moonshine.jpeg", 3,
     "Двойная перегонка, фиолетовая пенка. Восемь из десяти гоблинов становятся боевыми."),
    (12, "Эликсир «Тихая клетка»", 2600, 2200, "/product_img/elixir-quiet.jpeg", 3,
     "Успокаивающий состав. Гоблин перестаёт биться о прутья и начинает философствовать."),

    (13, "Пиратский жетон", 1800, None, "/product_img/token-pirate.jpeg", 4,
     "Латунный жетон с клеймом клетки. Даёт право войти в лавку без очереди — один раз."),
    (14, "Зуб гоблина", 3400, None, "/product_img/tooth-goblin.jpeg", 4,
     "Выпал сам. Бархатный мешочек и краткая биография предыдущего владельца — в комплекте."),
]

con = sqlite3.connect(DB)
cur = con.cursor()

cur.execute("DELETE FROM products")
cur.execute("DELETE FROM categories")

for cid, title, image in CATEGORIES:
    cur.execute(
        "INSERT INTO categories (id, title, image, createdAt, updatedAt) VALUES (?,?,?,?,?)",
        (cid, title, image, NOW, NOW),
    )

for pid, title, price, discont, image, cid, desc in PRODUCTS:
    cur.execute(
        """INSERT INTO products
           (id, title, price, discont_price, description, image, categoryId, createdAt, updatedAt)
           VALUES (?,?,?,?,?,?,?,?,?)""",
        (pid, title, price, discont, desc, image, cid, NOW, NOW),
    )

con.commit()

cur.execute("SELECT COUNT(*) FROM products")
products = cur.fetchone()[0]
cur.execute("SELECT COUNT(*) FROM categories")
categories = cur.fetchone()[0]
con.close()

print(json.dumps({"categories": categories, "products": products}, ensure_ascii=False))
