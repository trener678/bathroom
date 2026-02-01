import { Link, NavLink } from "react-router-dom";
import logo from "../../images/logo.svg";

import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <img src={logo} alt="Ремонт ванных комнат" />
        <nav className="menu">
          <ul className={styles.menu__list}>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Главная
              </NavLink>
            </li>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Цены
              </NavLink>
            </li>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Калькулятор ремонта
              </NavLink>
            </li>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Примеры работ
              </NavLink>
            </li>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Новости
              </NavLink>
            </li>
            <li className={styles.menu__item}>
              <NavLink to={"#"} className="menu__link">
                Отзывы
              </NavLink>
            </li>
          </ul>
        </nav>
        <a href="tel:+79500191919" className={styles.phone}>
          {"+7(950) 019 - 19 - 19"}
        </a>
      </div>
      <div className={styles.title__container}>
        <h1 className={styles.title}>a r t i s t i c</h1>
        <h2 className={styles.title__info}>
          Бережный и аккуратный ремонт для вашей ванной
        </h2>
      </div>
    </header>
  );
}
