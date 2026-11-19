function Header({ name, position }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>{position}</p>
    </header>
  );
}

export default Header;