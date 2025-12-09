export default function Projects({ data }) {
  return (
    <section className="projects container">
      <h2 className="gradient-text">{data.title}</h2>

      <div className="project-list">
        {data.items.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
