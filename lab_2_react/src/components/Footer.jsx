import { useEffect, useState } from 'react';

function Footer() {
  // Стан для даних, прочитаних з localStorage
  const [info, setInfo] = useState({});

  // useEffect з [] — виконується один раз, коли компонент з'являється на сторінці
  useEffect(() => {
    // 1. Зберігаємо інформацію про систему та браузер у localStorage
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('language', navigator.language);

    // 2. Зчитуємо ВСІ дані з localStorage
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      data[key] = localStorage.getItem(key);
    }

    // 3. Записуємо їх у стан — компонент перемалюється і покаже дані
    setInfo(data);
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-300 py-6 mt-4 px-4">
      <p className="text-sm tracking-wide text-center">
        © 2026 Ангеліна Демура · Зроблено з React та Tailwind CSS
      </p>
      <div className="max-w-5xl mx-auto mt-4 text-xs break-all">
        <h3 className="font-semibold text-violet-300 mb-2">
          Інформація про систему (з localStorage):
        </h3>
        <ul className="list-disc pl-5 space-y-1">
          {Object.entries(info).map(([key, value]) => (
            <li key={key}>
              <b>{key}:</b> {value}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
