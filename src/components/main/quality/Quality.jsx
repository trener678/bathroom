import styles from "./Quality.module.css";

export default function Quality() {
  return (
    <div className={styles.quality}>
      <div className={styles.info}>
        <p className={styles.text_top}>Почему выбирают нас</p>
        <h2 className={styles.title}>
          Мы работаем только в Санкт-Петербурге. Благодаря этому поддерживаем
          качество и не распыляемся
        </h2>
        <ul className={styles.menu__list}>
          <li className={styles.menu__item}>
            <h3 className={styles.item__title}>Гарантия</h3>
            <p className={styles.item__text}>
              Реальная гарантия <span>60 месяцев</span>
            </p>
          </li>
          <li className={styles.menu__item}>
            <h3 className={styles.item__title}>Выгода</h3>
            <p className={styles.item__text}>
              Ремонт ванной
              <br /> от <span>27 000 руб.</span>
            </p>
          </li>
          <li className={styles.menu__item}>
            <h3 className={styles.item__title}>Скорость</h3>
            <p className={styles.item__text}>
              Ванна под ключ
              <br /> за <span>12 дней</span>
            </p>
          </li>
          <li className={styles.menu__item}>
            <h3 className={styles.item__title}>Опыт</h3>
            <p className={styles.item__text}>
              Успешно трудимся начиная с <span>2007 года</span>
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}
