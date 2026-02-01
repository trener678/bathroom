export default function TypeOfWork({ back, text }) {
  return (
    <div className="type" style={{ backgroundImage: `url(${back})` }}>
      <p className="text">{text}</p>
    </div>
  );
}
