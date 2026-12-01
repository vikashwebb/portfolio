import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site, navLinks } from '../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const headerClass = [
    'navbar',
    scrolled && 'navbar--scrolled',
    open && 'navbar--open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass} role="banner">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__logo" aria-label={`${site.name} — home`}>
            <span className="navbar__tilde" aria-hidden="true">~</span>
            <span className="navbar__slash" aria-hidden="true">/</span>
            <span className="accent-text">{site.shortName}</span>
            <span className="navbar__dot" aria-hidden="true" />
          </Link>

          <nav className="navbar__nav" aria-label="Main navigation">
            <ul className="navbar__links">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => (isActive ? 'active' : undefined)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/contact" className="btn btn-primary navbar__cta">
            Let&apos;s talk
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="navbar__backdrop"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />

            <motion.nav
              id="mobile-menu"
              className="navbar__mobile"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="navbar__mobile-inner">
                <p className="navbar__mobile-label">Menu</p>
                <ul className="navbar__mobile-links">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.to}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) =>
                          `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                        }
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>

                <div className="navbar__mobile-footer">
                  <Link
                    to="/contact"
                    className="btn btn-primary navbar__mobile-cta"
                    onClick={() => setOpen(false)}
                  >
                    Let&apos;s talk
                  </Link>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 110;
          height: var(--nav-height);
          transition: background 0.25s, border-color 0.25s, box-shadow 0.25s;
        }

        .navbar--scrolled,
        .navbar--open {
          background: rgba(13, 13, 16, 0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
        }

        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }

        .navbar__logo {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.35rem;
          display: flex;
          align-items: center;
          gap: 0.2rem;
          position: relative;
          z-index: 1;
          text-transform: uppercase;
          letter-spacing: 0.01em;
        }
        .navbar__tilde {
          color: var(--lime);
        }
        .navbar__slash {
          color: var(--text-dim);
          margin-right: 0.1rem;
        }

        .navbar__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }

        .navbar__nav { display: none; }

        @media (min-width: 900px) {
          .navbar__nav { display: block; }
          .navbar__toggle { display: none !important; }
        }

        .navbar__links {
          display: flex;
          gap: 1.5rem;
          list-style: none;
        }

        .navbar__links a {
          font-size: 0.875rem;
          color: var(--text-muted);
          transition: color 0.2s;
        }

        .navbar__links a:hover,
        .navbar__links a.active {
          color: var(--text);
        }

        .navbar__links a.active {
          font-weight: 600;
        }

        .navbar__cta { display: none; }

        @media (min-width: 900px) {
          .navbar__cta {
            display: inline-flex;
            padding: 0.6rem 1.25rem;
            font-size: 0.875rem;
          }
        }

        .navbar__toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          margin-right: -0.5rem;
          border-radius: 12px;
          color: var(--text);
          position: relative;
          z-index: 1;
          transition: background 0.2s;
        }

        .navbar__toggle:hover,
        .navbar--open .navbar__toggle {
          background: var(--accent-dim);
        }

        @media (min-width: 900px) {
          .navbar__toggle { display: none; }
        }

        .navbar__backdrop {
          position: fixed;
          inset: 0;
          z-index: 105;
          border: none;
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          cursor: pointer;
        }

        .navbar__mobile {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 108;
          width: min(320px, 88vw);
          background: var(--bg-elevated);
          border-left: 1px solid var(--border);
          box-shadow: -12px 0 48px rgba(0, 0, 0, 0.45);
          padding-top: calc(var(--nav-height) + env(safe-area-inset-top, 0px));
          padding-bottom: env(safe-area-inset-bottom, 0px);
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        .navbar__mobile-inner {
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 1.25rem 1.5rem 2rem;
        }

        .navbar__mobile-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 1.5rem;
        }

        .navbar__mobile-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
        }

        .navbar__mobile-link {
          display: block;
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-muted);
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border);
          transition: color 0.2s, padding-left 0.2s;
        }

        .navbar__mobile-link:hover {
          color: var(--text);
          padding-left: 0.35rem;
        }

        .navbar__mobile-link--active {
          color: var(--text);
        }

        .navbar__mobile-link--active::before {
          content: '';
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
          margin-right: 0.5rem;
          vertical-align: middle;
          margin-top: -2px;
        }

        .navbar__mobile-footer {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
        }

        .navbar__mobile-cta {
          width: 100%;
        }
      `}</style>
    </>
  );
}
