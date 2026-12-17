function Header({ name, position }) {
  return (
    <header className="bg-gradient-to-r from-violet-800 to-fuchsia-600 text-white py-14 px-6 text-center shadow-lg">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mb-3">{name}</h1>
      <p className="text-lg md:text-xl opacity-90">{position}</p>
      <p className="mt-2 text-sm uppercase tracking-widest text-violet-200">
        НУ «Львівська політехніка» · ІКТА
      </p>
    </header>
  );
}

export default Header;
