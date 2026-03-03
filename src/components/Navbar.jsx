import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">🍪 CB SPA Test</span>
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/cookie-declaration">Cookie Declaration</NavLink>
    </nav>
  );
}