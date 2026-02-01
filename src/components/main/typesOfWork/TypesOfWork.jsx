import TypeOfWork from "./typeOfWork/TypeOfWork";

import styles from "./TypesOfWork.module.css";

import typeWork_1 from "../../../images/type-work-1.jpg";
import typeWork_2 from "../../../images/type-work-2.jpg";
import typeWork_3 from "../../../images/type-work-3.jpg";
import typeWork_4 from "../../../images/type-work-4.jpg";
import typeWork_5 from "../../../images/type-work-5.jpg";
import typeWork_6 from "../../../images/type-work-6.jpg";
import typeWork_7 from "../../../images/type-work-7.jpg";
import typeWork_8 from "../../../images/type-work-8.jpg";
import typeWork_9 from "../../../images/type-work-9.jpg";
import typeWork_10 from "../../../images/type-work-10.jpg";
import typeWork_11 from "../../../images/type-work-11.jpg";
import typeWork_12 from "../../../images/type-work-12.jpg";

export default function TypesOfWork() {
  return (
    <div className={styles.types}>
      <div className="container">
        <h2 className={styles.title}>Виды работ</h2>
        <div className={styles.types__list}>
          <TypeOfWork text="Ремонт санузлов под ключ" back={typeWork_1} />
          <TypeOfWork text="Закупка и доставка товаров" back={typeWork_2} />
          <TypeOfWork text="Демонтажные работы" back={typeWork_3} />
          <TypeOfWork text="Разводка электропроводки" back={typeWork_4} />
          <TypeOfWork text="Укладки плитки на стены и пол" back={typeWork_5} />
          <TypeOfWork text="Разводка труб" back={typeWork_6} />
          <TypeOfWork text="Отделка стен" back={typeWork_7} />
          <TypeOfWork text="Выравнивание полов" back={typeWork_8} />
          <TypeOfWork text="Отделка потолка" back={typeWork_9} />
          <TypeOfWork text="Дизайн проект" back={typeWork_10} />
          <TypeOfWork text="Установка бытовой техники" back={typeWork_11} />
          <TypeOfWork text="Установка сантехники" back={typeWork_12} />
        </div>
      </div>
    </div>
  );
}
