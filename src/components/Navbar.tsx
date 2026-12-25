import { NavLink, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export function Navbar() {
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          Library Lending
        </Link>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <NavLink to="/" end className="navbar__link">
            Catalog
          </NavLink>
          <NavLink to="/admin" className="navbar__link">
            Librarian Desk
          </NavLink>
          <NavLink to="/about" className="navbar__link">
            About &amp; Specs
          </NavLink>
        </nav>

        <div className="navbar__auth">
          {session ? (
            <>
              <span className="navbar__user">{session.user.username}</span>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn--primary btn--sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}