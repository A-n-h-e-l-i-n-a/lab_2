import { useEffect, useState } from 'react';

const VARIANT = 7; // мій номер варіанта

function Reviews() {
  const [comments, setComments] = useState([]);   // список відгуків
  const [loading, setLoading] = useState(true);   // чи йде завантаження
  const [error, setError] = useState(null);       // текст помилки

  // Отримуємо дані з сервера один раз при монтуванні
  useEffect(() => {
    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
        );
        if (!response.ok) throw new Error('Помилка сервера: ' + response.status);
        const data = await response.json();
        setComments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadComments();
  }, []);

  return (
    <section className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-4">
        Відгуки роботодавців
      </h2>

      {loading && <p className="text-slate-500">Завантаження...</p>}
      {error && <p className="text-red-500">Не вдалося завантажити: {error}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {comments.map((c) => (
          <article
            key={c.id}
            className="border border-violet-200 dark:border-slate-600 rounded-xl p-4 bg-violet-50 dark:bg-slate-700"
          >
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{c.name}</h3>
            <p className="text-sm text-violet-600 dark:text-violet-300 mb-2">{c.email}</p>
            <p className="text-slate-600 dark:text-slate-300 text-sm">{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
