import styles from "./TypeOfWork.module.css";

export default function TypeOfWork({ back, text }) {
  return (
    <div
      className={styles.type}
      style={{
        backgroundImage: `url(${back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "270px",
        height: "207px",
      }}
    >
      <p className={styles.text}>{text}</p>
    </div>
  );
}
