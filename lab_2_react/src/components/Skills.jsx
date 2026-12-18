function Skills({ skills = [] }) {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-4">Навички</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="px-3 py-1 rounded-lg bg-violet-100 text-violet-800 font-medium transition hover:bg-violet-600 hover:text-white hover:scale-105 cursor-default"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
