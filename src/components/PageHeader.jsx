import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { reveals } from '../lib/motion';

export default function PageHeader({ label, title, subtitle, backTo = '/' }) {
  return (
    <header className="page-header">
      <div className="container">
        <Link to={backTo} className="page-header__back">
          <ArrowLeft size={16} aria-hidden="true" />
          cd ..
        </Link>
        <motion.div
          initial={reveals.line.initial}
          animate={reveals.line.inView}
        >
          {label && <p className="section-label">{label}</p>}
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="section-subtitle page-header__subtitle">{subtitle}</p>}
        </motion.div>
      </div>
      <style>{`
        .page-header {
          padding: calc(var(--nav-height) + 3rem) 0 2.5rem;
          border-bottom: 1px solid var(--border);
          background: var(--bg-elevated);
        }
        .page-header__back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          transition: color 0.2s;
        }
        .page-header__back:hover { color: var(--accent); }
        .page-header__title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 5vw, 2.75rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.15;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }
        .page-header__subtitle { margin-top: 0; }
      `}</style>
    </header>
  );
}
