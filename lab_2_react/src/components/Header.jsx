function Header({ name, position, theme, onToggleTheme }) {
  return (
    <header className="bg-gradient-to-r from-violet-800 to-fuchsia-600 dark:from-indigo-950 dark:to-violet-900 text-white py-14 px-6 text-center shadow-lg">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mb-3">{name}</h1>
      <p className="text-lg md:text-xl opacity-90">{position}</p>
      <p className="mt-2 text-sm uppercase tracking-widest text-violet-200">
        НУ «Львівська політехніка» · ІКТА
      </p>
      {/* ЛР4: кнопка ручного перемикання теми */}
      <button
        onClick={onToggleTheme}
        className="mt-6 px-5 py-2 rounded-full bg-white text-violet-800 font-semibold shadow hover:scale-105 transition"
      >
        {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
      </button>
    </header>
  );
}

export default Header;
