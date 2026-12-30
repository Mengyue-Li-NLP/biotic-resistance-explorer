import { Link, NavLink } from "react-router-dom";
import { Leaf } from "lucide-react";

const navItems = [
  { path: "/", label: "Overview" },
  { path: "/studies", label: "Studies" },
  { path: "/compare", label: "Compare" },
  { path: "/evidence", label: "Evidence" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="Biotic Resistance Explorer — Home">
        <div className="brand-icon">
          <Leaf size={24} />
        </div>
        <span>Biotic Resistance Explorer</span>
      </Link>

      <nav className="nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}