import Examples from "./examples/Examples";
import Quality from "./quality/Quality";
import TypesOfWork from "./typesOfWork/TypesOfWork";

export default function Main() {
  return (
    <main className="main">
      <Quality />
      <TypesOfWork />
      <Examples />
    </main>
  );
}
