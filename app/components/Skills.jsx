export default function Skills({ data }) {
  return (
    <section className="skills container">
      <h2 className="gradient-text">{data.title}</h2>

      <div className="skill-list">
        {data.items.map((skill, i) => (
          <span key={i} className="skill">{skill}</span>
        ))}
      </div>
    </section>
  );
}
