import { NavLink } from 'react-router-dom';
import './Navbar.css';

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/#habilidades', label: 'Habilidades' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        WD<span className="navbar-logo-dot">.</span>
      </div>
      <nav className="navbar-links">
        {enlaces.map((enlace) => (
          <NavLink
            key={enlace.label}
            to={enlace.to}
            className={({ isActive }) =>
              `navbar-pill ${isActive ? 'navbar-pill-active' : ''}`
            }
            end={enlace.to === '/'}
          >
            {enlace.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
