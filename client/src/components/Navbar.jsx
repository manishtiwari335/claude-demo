import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-inner">
          <NavLink to="/" className="brand">
            <div className="brand-icon">
              <i className="bi bi-file-earmark-pdf-fill" />
            </div>
            <span className="brand-text">
              PDF<span>usion</span>
            </span>
          </NavLink>

          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                <i className="bi bi-house-fill" /> Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/merge" className={({ isActive }) => isActive ? 'active' : ''}>
                <i className="bi bi-file-earmark-plus-fill" /> Merge PDFs
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
                <i className="bi bi-info-circle-fill" /> About
              </NavLink>
            </li>
            <li style={{ marginLeft: '8px' }}>
              <NavLink to="/merge" className="btn-primary" style={{ padding: '9px 20px', fontSize: '0.88rem' }}>
                <i className="bi bi-lightning-fill" /> Get Started
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
