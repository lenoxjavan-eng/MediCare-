import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../services/authContext';

function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">MediCare+</div>
        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/departments" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
            Departments
          </NavLink>
          <NavLink to="/appointment" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
            Book Appointment
          </NavLink>
          <NavLink to="/problems" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
            Pre-Visit Problems
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
            Contact
          </NavLink>
          {!user ? (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}>
                Login
              </NavLink>
              <NavLink to="/signup" className={({ isActive }) => (isActive ? 'nav-link nav-active nav-cta' : 'nav-link nav-cta')}>
                Sign Up
              </NavLink>
            </>
          ) : (
            <button type="button" className="nav-link nav-button" onClick={logout}>
              Logout
            </button>
          )}
        </nav>
      </header>

      <main className="content-area">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 MediCare+. Your health, our priority.</p>
      </footer>
    </div>
  );
}

export default Layout;
