import { Link } from "react-router-dom";
import logo from "../../images/logo.svg";

import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className="header__inner">
          <img src={logo} alt="Ремонт ванных комнат" />
          <nav className="menu">
            <ul className="menu__list">
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Главная
                </Link>
              </li>
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Цены
                </Link>
              </li>
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Калькулятор ремонта
                </Link>
              </li>
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Примеры работ
                </Link>
              </li>
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Новости
                </Link>
              </li>
              <li className="menu__item">
                <Link to={"#"} className="menu__link">
                  Отзывы
                </Link>
              </li>
            </ul>
          </nav>
          <a href="tel:+89500191919">{"+8(950) 019 - 19 - 19"}</a>
        </div>
      </div>
    </header>
  );
}
