function Skills({ list }) {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <ul>
        {list.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;