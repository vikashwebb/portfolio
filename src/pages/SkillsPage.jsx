import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { skillGroups, skillIcons } from '../data/site';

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
      `}</style>
    </main>
  );
}
