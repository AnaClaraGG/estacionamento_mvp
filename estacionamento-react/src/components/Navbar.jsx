import { NavLink } from 'react-router-dom';
import { CarIcon, GridIcon, ListIcon, PlusIcon } from './Icons';

const LINKS = [
  { to: '/', label: 'Cadastrar reserva', Icone: PlusIcon, end: true },
  { to: '/vagas', label: 'Vagas cadastradas', Icone: ListIcon },
  { to: '/disponiveis', label: 'Vagas disponíveis', Icone: GridIcon },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <NavLink
          className="brand"
          to="/"
          aria-label="Estacionamento Vista Verde - início"
        >
          <span className="brand__mark" aria-hidden="true">
            <CarIcon />
          </span>
          <span className="brand__text">
            <span className="brand__name">Estacionamento</span>
            <span className="brand__sub">Condomínio Vista Verde</span>
          </span>
        </NavLink>

        <nav className="nav" aria-label="Navegação principal">
          {LINKS.map(({ to, label, Icone, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav__link${isActive ? ' is-active' : ''}`
              }
            >
              <Icone />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
