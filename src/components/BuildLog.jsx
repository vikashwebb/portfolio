import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

// A single terminal line that types itself out (respects reduced motion).
function TypeLine({ text, className = '', delay = 0, speed = 12, onDone }) {
  const [shown, setShown] = useState(0);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setShown(text.length);
      onDone?.();
      return;
    }
    let i = 0;
    let raf;
    let start;
    const step = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start - delay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      i = Math.min(text.length, Math.floor(elapsed / speed));
      setShown(i);
      if (i < text.length) {
        raf = requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span className={className}>
      {text.slice(0, shown)}
      {shown < text.length && <span className="term-caret" aria-hidden="true" />}
    </span>
  );
}

// Section header styled as a build-log file path, e.g. `~/projects/`.
export default function BuildLog({ path, label, children, lines = [] }) {
  return (
    <div className="buildlog">
      <div className="buildlog__head">
        <span className="buildlog__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="buildlog__path term-dim">{path}</span>
      </div>

      {label && (
        <p className="section-label buildlog__label">
          <TypeLine text={label} />
        </p>
      )}

      {children}

      {lines.length > 0 && (
        <div className="buildlog__log" aria-hidden="true">
          {lines.map((line, i) => (
            <p key={i} className="buildlog__line">
              <TypeLine text={line} delay={i * 220} />
            </p>
          ))}
        </div>
      )}

      <style>{`
        .buildlog {
          margin-bottom: 2.5rem;
        }
        .buildlog__head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0.75rem;
          margin-bottom: 1.25rem;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: var(--bg-elevated);
          font-family: var(--font-mono);
          font-size: 0.8rem;
        }
        .buildlog__dots {
          display: flex;
          gap: 0.35rem;
        }
        .buildlog__dots i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--text-dim);
        }
        .buildlog__dots i:nth-child(1) { background: #f87171; }
        .buildlog__dots i:nth-child(2) { background: #fbbf24; }
        .buildlog__dots i:nth-child(3) { background: #a3e635; }
        .buildlog__label {
          margin-bottom: 0.75rem;
        }
        .buildlog__log {
          margin-top: 1.5rem;
          padding: 1rem 1.25rem;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: rgba(13, 13, 16, 0.6);
          font-family: var(--font-mono);
          font-size: 0.82rem;
          line-height: 1.9;
        }
        .buildlog__line {
          color: var(--text-muted);
        }
        .term-caret {
          display: inline-block;
          width: 0.55em;
          height: 1em;
          margin-left: 1px;
          background: var(--accent);
          vertical-align: text-bottom;
          animation: caret-blink 1s steps(1) infinite;
        }
        @keyframes caret-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .term-caret { display: none; }
        }
      `}</style>
    </div>
  );
}
