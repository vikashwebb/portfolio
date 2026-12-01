import { Link } from 'react-router-dom';
import { site, navLinks } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const pageLinks = navLinks.filter((l) => l.to !== '/');

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p>
            <span className="term-dim">~/</span> © {year} <strong>{site.name}</strong>
          </p>
          <p className="footer__role term-dim">
            {site.title} · {site.location}
          </p>
        </div>

        <nav className="footer__pages" aria-label="Site pages">
          {pageLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              <span className="term-dim">~/</span>
              {link.label.toLowerCase()}
            </Link>
          ))}
        </nav>

        <nav className="footer__social" aria-label="Social links">
          <a href={site.social.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {/* <a href={site.social.codepen} target="_blank" rel="noopener noreferrer">
            CodePen
          </a> */}
          <a href={site.social.medium} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          <a href={site.social.npm} target="_blank" rel="noopener noreferrer">
            npm
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
        </nav>
      </div>

      <style>{`
        .footer {
          padding: 2.5rem 0 5.5rem;
          border-top: 1px solid var(--border);
          background: var(--bg-elevated);
        }
        .footer__inner {
          display: grid;
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .footer__inner {
            grid-template-columns: 1fr auto auto;
            align-items: start;
          }
        }
        .footer__brand p {
          color: var(--text-muted);
          font-size: 0.875rem;
        }
        .footer strong { color: var(--text); }
        .footer__role {
          margin-top: 0.25rem;
          font-size: 0.8rem !important;
          font-family: var(--font-mono);
        }
        .footer__pages,
        .footer__social {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem 1.5rem;
        }
        .footer__pages a {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .footer__social a {
          font-size: 0.875rem;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .footer a:hover { color: var(--accent); }
      `}</style>
    </footer>
  );
}
