import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, Github, Linkedin, Package, Newspaper } from 'lucide-react';
import { site } from '../data/site';
import { springs, curves, isCoarsePointer, prefersReducedMotion } from '../lib/motion';

function getBootLines() {
  const host =
    typeof window !== 'undefined'
      ? window.location.host
      : site.url.replace(/^https?:\/\//, '');
  return [
    { text: '$ vikash-portfolio@2.0.0', cls: 'term-dim' },
    { text: '$ npm run dev', cls: '' },
    { text: '✓ ready in 284ms', cls: 'term-ok' },
    { text: `➜ live: ${host}`, cls: 'term-accent' },
  ];
}

function TypeLine({ text, cls = '', delay = 0, speed = 14, onDone }) {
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
    <span className={cls}>
      {text.slice(0, shown)}
      {shown < text.length && <span className="term-caret" aria-hidden="true" />}
    </span>
  );
}

export default function Hero() {
  const [booted, setBooted] = useState(false);
  const [progress, setProgress] = useState(0);
  const heroRef = useRef(null);

  // Cursor glow (desktop, fine pointer only)
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const glowX = useSpring(mx, springs.cursor);
  const glowY = useSpring(my, springs.cursor);
  const glowOpacity = useTransform(
    [mx, my],
    ([x, y]) => (x === -400 && y === -400 ? 0 : 1)
  );
  const glowSize = useTransform(glowOpacity, [0, 1], [180, 520]);

  useEffect(() => {
    if (isCoarsePointer() || prefersReducedMotion()) return;
    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  // Boot progress bar sweeps while the terminal types
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (ts) => {
      const t = Math.min(1, (ts - start) / 1400);
      setProgress(t);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // After the last boot line finishes, reveal the content
  useEffect(() => {
    if (progress >= 1) {
      const t = setTimeout(() => setBooted(true), 350);
      return () => clearTimeout(t);
    }
  }, [progress]);

  const headline = `Hey, I'm ${site.name}`;
  const bootLines = getBootLines();

  return (
    <section className="hero" aria-labelledby="hero-heading" ref={heroRef}>
      <div className="container hero__grid">
        <div className="hero__content">
          <AnimatePresence>
            {booted && (
              <motion.div
                className="hero__main"
                initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 0.9, ease: curves.quartOut }}
              >
                <p className="hero__eyebrow">
                  <span className="hero__status" aria-hidden="true" />
                  {site.availability}
                </p>

                <h1 id="hero-heading" className="hero__title">
                  <span className="hero__title-split">
                    {headline.split(' ').map((word, i) => (
                      <motion.span
                        key={i}
                        className="hero__word"
                        initial={{ y: '110%' }}
                        animate={{ y: 0 }}
                        transition={{ ...springs.hero, delay: 0.05 + i * 0.07 }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                  <span className="hero__title-line">— {site.title}</span>
                </h1>

                <p className="hero__tagline">{site.tagline}</p>

                <div className="hero__actions">
                  <Link to="/services" className="btn btn-primary">
                    <span className="term-prompt" /> what I do
                  </Link>
                  <Link to="/contact" className="btn btn-ghost">
                    contact
                  </Link>
                </div>

                <div className="hero__social">
                  <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                    <Github size={20} />
                  </a>
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                    <Linkedin size={20} />
                  </a>
                  {/* <a href={site.social.codepen} target="_blank" rel="noopener noreferrer" aria-label="CodePen profile">
                    <Codepen size={20} />
                  </a> */}
                  <a href={site.social.medium} target="_blank" rel="noopener noreferrer" aria-label="Medium profile">
                    <Newspaper size={20} />
                  </a>
                  <a href={site.social.npm} target="_blank" rel="noopener noreferrer" aria-label="npm packages">
                    <Package size={20} />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Boot terminal fills the right column */}
        <div className="hero__visual">
          <div className="hero__terminal card" role="img" aria-label="Terminal booting the portfolio">
            <div className="hero__terminal-head">
              <span className="hero__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="term-dim">zsh — portfolio</span>
            </div>
            <div className="hero__terminal-body">
              {bootLines.map((line, i) => (
                <p key={i} className="hero__terminal-line">
                  <TypeLine text={line.text} cls={line.cls} delay={i * 420} />
                </p>
              ))}
              {/* progress bar */}
              <div className="hero__progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
              {booted && (
                <p className="hero__terminal-done term-ok">
                  ✓ portfolio ready — scroll to explore
                </p>
              )}
            </div>
          </div>

          {/* Spec card fills remaining height below the terminal */}
          <div className="hero__spec card" aria-hidden="true">
            <div className="hero__spec-row">
              <span className="term-dim">name</span>
              <span>{site.name}</span>
            </div>
            <div className="hero__spec-row">
              <span className="term-dim">role</span>
              <span>{site.title}</span>
            </div>
            <div className="hero__spec-row">
              <span className="term-dim">location</span>
              <span>{site.location}</span>
            </div>
            <div className="hero__spec-row">
              <span className="term-dim">status</span>
              <span className="term-ok">available</span>
            </div>
          </div>
        </div>

        {/* Signature glow orb follows cursor */}
        <motion.div
          className="hero__glow"
          aria-hidden="true"
          style={{
            x: glowX,
            y: glowY,
            width: glowSize,
            height: glowSize,
            opacity: glowOpacity,
          }}
        />
      </div>

      <a href="#services-preview" className="hero__scroll" aria-label="Scroll to services">
        <ArrowDown size={20} />
      </a>

      <style>{`
        .hero {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: var(--nav-height);
          position: relative;
          overflow: hidden;
        }
        .hero__grid {
          display: grid;
          gap: 3rem;
          align-items: center;
          padding: 4rem 0 6rem;
          position: relative;
        }
        @media (min-width: 900px) {
          .hero__grid { grid-template-columns: 1.1fr 0.9fr; gap: 4rem; }
        }
        .hero__content { position: relative; z-index: 2; }

        /* Right visual column */
        .hero__visual {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Terminal */
        .hero__terminal {
          padding: 0;
          overflow: hidden;
          font-family: var(--font-mono);
          font-size: 0.85rem;
        }
        .hero__terminal-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.6rem 0.9rem;
          border-bottom: 1px solid var(--border);
          background: var(--bg-elevated);
        }
        .hero__dots { display: flex; gap: 0.35rem; }
        .hero__dots i {
          width: 10px; height: 10px; border-radius: 50%; background: var(--text-dim);
        }
        .hero__dots i:nth-child(1) { background: #f87171; }
        .hero__dots i:nth-child(2) { background: #fbbf24; }
        .hero__dots i:nth-child(3) { background: #a3e635; }
        .hero__terminal-body {
          padding: 1rem 1.1rem 1.25rem;
          line-height: 1.9;
        }
        .hero__terminal-line { color: var(--text-muted); }
        .hero__progress {
          margin-top: 0.9rem;
          height: 3px;
          border-radius: 999px;
          background: rgba(244, 242, 236, 0.08);
          overflow: hidden;
        }
        .hero__progress span {
          display: block;
          height: 100%;
          width: 100%;
          background: var(--accent);
          transform-origin: left;
          transform: scaleX(0);
        }
        .hero__terminal-done {
          margin-top: 0.75rem;
          font-weight: 600;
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

        /* Spec card */
        .hero__spec {
          padding: 1.1rem 1.3rem;
          font-family: var(--font-mono);
          font-size: 0.82rem;
        }
        .hero__spec-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
          padding: 0.45rem 0;
          border-bottom: 1px solid var(--border);
        }
        .hero__spec-row:last-child { border-bottom: none; }
        .hero__spec-row .term-dim { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.06em; }

        /* Main content */
        .hero__main { margin-top: 2.5rem; }
        .hero__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
          padding: 0.4rem 0.9rem;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--bg-card);
        }
        .hero__status {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--lime);
          box-shadow: 0 0 12px var(--lime);
          animation: pulse 2s ease infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(2.6rem, 7vw, 4.5rem);
          font-weight: 800;
          line-height: 1.02;
          letter-spacing: -0.02em;
          margin-bottom: 1.25rem;
          text-transform: uppercase;
        }
        .hero__title-split {
          display: inline-block;
          overflow: hidden;
        }
        .hero__word {
          display: inline-block;
          margin-right: 0.22em;
        }
        .hero__title-line {
          display: block;
          font-size: 0.5em;
          font-weight: 600;
          color: var(--accent);
          margin-top: 0.3em;
          letter-spacing: 0.02em;
        }
        .hero__tagline {
          font-size: 1.1rem;
          color: var(--text-muted);
          max-width: 42ch;
          margin-bottom: 2rem;
        }
        .hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .hero__social {
          display: flex;
          gap: 1rem;
        }
        .hero__social a {
          display: flex;
          padding: 0.65rem;
          border-radius: 10px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          transition: color 0.2s, border-color 0.2s;
        }
        .hero__social a:hover {
          color: var(--accent-strong);
          border-color: var(--accent-line);
        }

        /* Cursor glow */
        .hero__glow {
          position: absolute;
          top: 0;
          left: 0;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232, 184, 75, 0.14), transparent 65%);
          pointer-events: none;
          z-index: 1;
          transform: translate(-50%, -50%);
        }

        .hero__scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: var(--text-muted);
          animation: bounce 2s ease infinite;
          z-index: 3;
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero__glow { display: none; }
        }
      `}</style>
    </section>
  );
}
