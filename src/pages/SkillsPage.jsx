import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { skillGroups, skillIcons } from '../data/site';
import pkg from '../../package.json';

const runtimeDeps = Object.entries(pkg.dependencies ?? {});
const devDeps = Object.entries(pkg.devDependencies ?? {});

export default function SkillsPage() {
  return (
    <main>
      <PageHeader
        label="Stack"
        title="Tools & technologies"
        subtitle="The stack I use to design, build, and ship products."
      />

      <section className="section">
        <div className="container skills-page">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.name}
              className="skills-page__group card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <h2>{group.name}</h2>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    {skillIcons[skill] ? (
                      <img src={skillIcons[skill]} alt="" aria-hidden="true" />
                    ) : (
                      <span className="skills-page__fallback" aria-hidden="true">
                        {skill.charAt(0)}
                      </span>
                    )}
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            className="skills-page__deps card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="skills-page__deps-head">
              <div>
                <h2>Built with</h2>
                <p>npm packages powering this site</p>
              </div>
              <span className="skills-page__deps-badge">v{pkg.version}</span>
            </div>

            {[
              { label: 'Runtime', items: runtimeDeps },
              { label: 'Dev', items: devDeps },
            ].map((group) => (
              <div key={group.label} className="skills-page__deps-group">
                <span className="skills-page__deps-label">{group.label}</span>
                <ul>
                  {group.items.map(([name, version]) => (
                    <li key={name}>
                      <span className="skills-page__dep-name">{name}</span>
                      <span className="skills-page__dep-version">{version}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <style>{`
        .skills-page {
          display: grid;
          gap: 1.25rem;
        }
        @media (min-width: 768px) {
          .skills-page { grid-template-columns: repeat(3, 1fr); }
        }
        .skills-page__group {
          padding: 1.75rem;
        }
        .skills-page__group h2 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          color: var(--accent);
        }
        .skills-page__group ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .skills-page__group li {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.95rem;
          color: var(--text-muted);
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--border);
        }
        .skills-page__group li img {
          width: 26px;
          height: 26px;
          object-fit: contain;
          flex-shrink: 0;
        }
        .skills-page__fallback {
          width: 26px;
          height: 26px;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          background: var(--accent-dim);
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 700;
        }
        .skills-page__group li:last-child {
          border-bottom: none;
        }
        .skills-page__deps {
          grid-column: 1 / -1;
          padding: 2rem;
        }
        .skills-page__deps-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1.5rem;
        }
        .skills-page__deps-head h2 {
          font-family: var(--font-display);
          font-size: 1.2rem;
          color: var(--accent);
          margin-bottom: 0.25rem;
        }
        .skills-page__deps-head p {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .skills-page__deps-badge {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid var(--accent-line);
          border-radius: 999px;
          padding: 0.3rem 0.7rem;
        }
        .skills-page__deps-group + .skills-page__deps-group {
          margin-top: 1.25rem;
        }
        .skills-page__deps-label {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-dim);
        }
        .skills-page__deps-group ul {
          list-style: none;
          display: grid;
          gap: 0.4rem;
          margin-top: 0.6rem;
        }
        @media (min-width: 640px) {
          .skills-page__deps-group ul { grid-template-columns: repeat(2, 1fr); }
        }
        .skills-page__deps-group li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.55rem 0.75rem;
          border: 1px solid var(--border);
          border-radius: 10px;
        }
        .skills-page__dep-name {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          color: var(--text);
        }
        .skills-page__dep-version {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-dim);
        }
      `}</style>
    </main>
  );
}
