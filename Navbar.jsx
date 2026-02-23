import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Tourify</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/trips">Destinations</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <a href="tel:9754326500">
        <button>Call Us</button>
      </a>
    </nav>
  );
}

export default Navbar;