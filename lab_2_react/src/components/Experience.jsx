function Experience() {
  const projects = [
    { title: 'Вебрезюме на HTML та React', text: 'Семантична розмітка, компоненти React, Vite, Git і GitHub.' },
    { title: 'REST API на Python', text: 'Застосунок на FastAPI з базою даних SQLite.' },
    { title: 'Інформаційна система аеропорту', text: 'Проєктування та створення бази даних у MySQL.' },
  ];

  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-1">Досвід роботи</h2>
      <p className="text-sm text-slate-500 mb-4">Навчальні проєкти</p>
      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <article key={p.title} className="border-l-4 border-fuchsia-400 pl-4 py-1 hover:bg-fuchsia-50 dark:hover:bg-slate-700 rounded-r-lg">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{p.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
