import Example from "./example/Example";

export default function Examples() {
  return (
    <div className="examples">
      <div className="container">
        <h2 className="title">Примеры работ</h2>
        <div className="examples__list">
          <Example />
        </div>
      </div>
    </div>
  );
}
