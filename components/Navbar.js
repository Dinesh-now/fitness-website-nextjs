export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">FITBEGIN</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#trainers">Trainers</a></li>
      </ul>

      <a href="#contact" className="nav-button">JOIN US</a>
    </nav>
  );
}