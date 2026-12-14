import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { inicioDe, useAuth } from '../auth';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const destino = user ? inicioDe(user.rol) : '/login';

  return (
    <>
      <header className="nav">
        <div className="container nav-in">
          <Link to="/" className="logo">
            LABO <span>IA</span>
          </Link>
          <nav className="nav-links" aria-label="Principal">
            <NavLink to="/proyectos">Proyectos</NavLink>
            <NavLink to="/tecnologias">Tecnologías</NavLink>
            <NavLink to="/contacto">Contacto</NavLink>
            {user && (
              <button
                type="button"
                className="link-btn"
                onClick={async () => {
                  await logout();
                  navigate('/');
                }}
              >
                Salir
              </button>
            )}
            <Link to={destino} className={`icon-btn${user ? ' on' : ''}`} aria-label={user ? 'Mi cuenta' : 'Iniciar sesión'}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
