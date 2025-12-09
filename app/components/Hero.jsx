export default function Hero({ data }) {
  return (
    <section className="hero container">
      <h1 className="gradient-text">{data.title}</h1>
      <p>{data.subtitle}</p>

      <div className="hero-buttons">
        {data.buttons.map((btn, i) => (
          <button key={i}>{btn}</button>
        ))}
      </div>
    </section>
  );
}
