export default function Example({ area, deadlines }) {
  return (
    <div className="example">
      <div className="images"></div>
      <div className="info">
        <h4 className="title">title</h4>
        <div className="area">
          <p className="area_number">{area}</p>
          <p className="area__text">Площадь санузла</p>
        </div>
        <div className="deadlines">
          <p className="deadlines__number">{deadlines}</p>
          <p className="deadlines__text">Сроки ремонта</p>
        </div>
      </div>
    </div>
  );
}
