import logo from "../assets/little-lemon-logo.svg";

export default function Header({ onBook }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Little Lemon home">
          <img src={logo} alt="Little Lemon Mediterranean Kitchen" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#top">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about-heading">About</a>
          <button className="nav-book" type="button" onClick={onBook}>Reserve a table</button>
        </nav>
      </div>
    </header>
  );
}
