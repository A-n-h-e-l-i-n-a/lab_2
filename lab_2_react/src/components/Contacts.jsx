function Contacts() {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-4">Контакти</h2>
      <div className="flex flex-col gap-3">
        <a
          href="mailto:anhelina.demura.kb.2025@lpnu.ua"
          className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-violet-600 hover:text-white transition"
        >
          ✉ anhelina.demura.kb.2025@lpnu.ua
        </a>
        <a
          href="https://github.com/A-n-h-e-l-i-n-a"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-violet-600 hover:text-white transition"
        >
          GitHub: A-n-h-e-l-i-n-a ↗
        </a>
      </div>
    </section>
  );
}

export default Contacts;
