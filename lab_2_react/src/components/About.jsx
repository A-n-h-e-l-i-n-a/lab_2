function About() {
  return (
    <section className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 border-l-8 border-violet-500 transition hover:shadow-xl">
      <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-3">Про мене</h2>
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        Навчаюся в інституті ІКТА на кафедрі захисту інформації. Цікавлюся
        кібербезпекою та веброзробкою, вивчаю HTML, CSS, React, Python і бази даних.
      </p>
      <span className="inline-block mt-4 px-4 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
        Шукаю практику
      </span>
    </section>
  );
}

export default About;
