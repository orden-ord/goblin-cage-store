import Icon from "../Icon";
import styles from "./ContactBlock.module.css";

/**
 * Контакты как пропуск в лавку: перфорированный край, штамп,
 * рукописный план вместо вставки карты со стороннего сервиса.
 */
export default function ContactBlock() {
  return (
    <section className={styles.section} id="contacts">
      <div className="container">
        <div className={styles.ticket}>
          <span className={styles.perforation} aria-hidden="true" />

          <div className={styles.info}>
            <h2 className={styles.title}>Лавка и склад</h2>
            <p className={styles.text}>
              Клетки выставлены у входа, тяжёлые модели выдаём со склада.
              Замки и цепи — в отделе фурнитуры.
            </p>

            <dl className={styles.rows}>
              <div className={styles.row}>
                <dt>адрес</dt>
                <dd>Владивосток, Гоблинский переулок</dd>
              </div>
              <div className={styles.row}>
                <dt>телефон</dt>
                <dd><a href="tel:+74230000000">+7 (423) 000-00-00</a></dd>
              </div>
              <div className={styles.row}>
                <dt>часы</dt>
                <dd>ежедневно, 10:00 — 20:00</dd>
              </div>
            </dl>

            <p className={styles.hand}>Самовывоз со склада в часы работы.</p>
          </div>

          <figure className={styles.map}>
            <svg viewBox="0 0 480 360" className={styles.mapSvg} role="img" aria-label="Схема расположения лавки">
              <rect width="480" height="360" fill="#f7efdd" />

              <g stroke="#cbb995" strokeWidth="14" fill="none" strokeLinecap="round">
                <path d="M-20 250 L140 226 L250 250 L500 214" />
                <path d="M120 -20 L138 130 L96 360" />
                <path d="M360 -20 L338 120 L392 360" />
              </g>
              <g stroke="#a58f6a" strokeWidth="1.4" fill="none" strokeDasharray="7 7">
                <path d="M-20 250 L140 226 L250 250 L500 214" />
                <path d="M120 -20 L138 130 L96 360" />
                <path d="M360 -20 L338 120 L392 360" />
              </g>

              <g fill="none" stroke="#9c8a6d" strokeWidth="1.2">
                <rect x="170" y="150" width="120" height="62" />
                <path d="M170 181h120M200 150v62M260 150v62" />
              </g>
              <text x="230" y="140" textAnchor="middle" fill="#6b5f4e" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
                АРЕНА
              </text>

              <g fill="#efe3cc" stroke="#cbb995" strokeWidth="1.2">
                <rect x="24" y="60" width="66" height="46" />
                <rect x="300" y="40" width="52" height="40" />
                <rect x="330" y="250" width="64" height="42" />
                <rect x="40" y="280" width="46" height="38" />
              </g>

              <g transform="translate(250 210)">
                <path d="M0 26 C0 26 -16 8 -16 -2 A16 16 0 0 1 16 -2 C16 8 0 26 0 26Z"
                  fill="#8f3b2e" stroke="#241a12" strokeWidth="2" />
                <circle cx="0" cy="-2" r="5.4" fill="#f7efdd" />
              </g>
              <text x="266" y="244" fill="#17120c" fontSize="12" fontWeight="600" fontFamily="Onest, sans-serif">
                Goblin Cage Store
              </text>

              <g transform="translate(428 302)" stroke="#6b5f4e" fill="none" strokeWidth="1.2">
                <circle r="15" />
                <path d="M0 -15 V-6M0 6V15M-15 0H-6M6 0H15" />
                <path d="M0 -9 L4 0 L0 9Z" fill="#8f3b2e" stroke="none" />
              </g>

              <g stroke="#6b5f4e" strokeWidth="1.2">
                <path d="M32 340h54M32 335v10M86 335v10" />
              </g>
              <text x="32" y="330" fill="#6b5f4e" fontSize="9" fontFamily="JetBrains Mono, monospace">100 м</text>
            </svg>
          </figure>

          <span className={styles.stamp} aria-hidden="true">
            <Icon name="cage" size={22} />
            <b>лавка</b>
          </span>
        </div>
      </div>
    </section>
  );
}
