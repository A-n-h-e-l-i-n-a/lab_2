import { useEffect, useState } from 'react';

// Сюди вставте свою адресу з Formspree (та сама, що в Частині 1)
const FORMSPREE_URL = 'https://formspree.io/f/mqpbdpzw';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false); // спочатку вікно закрите

  useEffect(() => {
    // Якщо користувач уже закривав вікно в цій сесії — більше не показуємо
    if (sessionStorage.getItem('feedbackClosed')) return;

    // Через 1 хвилину (60000 мс) відкриваємо модальне вікно
    const timer = setTimeout(() => setIsOpen(true), 60000);

    // Прибираємо таймер, якщо компонент зникне зі сторінки
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    setIsOpen(false);
    sessionStorage.setItem('feedbackClosed', 'true');
  }

  const inputClass =
    'w-full mt-1 px-3 py-2 rounded-lg border border-violet-300 dark:border-slate-600 dark:bg-slate-900';

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="relative bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl p-6 w-11/12 max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold text-violet-800 dark:text-violet-300 mb-4">
              Зворотний зв'язок
            </h2>
            <form action={FORMSPREE_URL} method="POST" className="flex flex-col gap-3">
              <label className="font-semibold">Ім'я
                <input type="text" name="name" required className={inputClass} />
              </label>
              <label className="font-semibold">Email
                <input type="email" name="email" required className={inputClass} />
              </label>
              <label className="font-semibold">Телефон
                <input type="tel" name="phone" placeholder="+380..." required className={inputClass} />
              </label>
              <label className="font-semibold">Повідомлення
                <textarea name="message" rows="4" required className={inputClass} />
              </label>
              <div className="flex gap-3 mt-2">
                <button type="submit" className="flex-1 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">
                  Надіслати
                </button>
                <button type="button" onClick={handleClose} className="flex-1 py-2 rounded-lg bg-slate-200 dark:bg-slate-600 font-semibold hover:bg-slate-300">
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
