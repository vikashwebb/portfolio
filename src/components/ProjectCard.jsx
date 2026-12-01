import { motion } from 'framer-motion';

export default function ProjectCard({ project, index = 0 }) {
  const content = (
    <>
      <div className="project-card__media">
        <img src={project.image} alt={project.title} loading="lazy" />
        <span className="project-card__category">{project.category}</span>
      </div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="project-card__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </>
  );

  const shared = {
    className: `project-card card${project.link ? ' project-card--link' : ''}`,
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { delay: index * 0.05 },
  };

  return (
    <>
      {project.link ? (
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          {...shared}
        >
          {content}
        </motion.a>
      ) : (
        <motion.article {...shared}>{content}</motion.article>
      )}
      <style>{`
        .project-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 0;
          color: inherit;
        }
        .project-card__media {
          position: relative;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: var(--bg-elevated);
        }
        .project-card__media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s var(--ease-out);
        }
        .project-card:hover .project-card__media img {
          transform: scale(1.04);
        }
        .project-card__category {
          position: absolute;
          top: 0.85rem;
          left: 0.85rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--accent-strong);
          background: var(--bg-overlay);
          border: 1px solid var(--accent-line);
          border-radius: 999px;
          padding: 0.3rem 0.7rem;
          backdrop-filter: blur(8px);
        }
        .project-card__body {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }
        .project-card__body h3 {
          font-family: var(--font-display);
          font-size: 1.2rem;
          letter-spacing: -0.01em;
        }
        .project-card__body p {
          color: var(--text-muted);
          font-size: 0.9rem;
          flex: 1;
        }
        .project-card__tags {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 0.35rem;
        }
        .project-card__tags li {
          font-size: 0.72rem;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          color: var(--text-dim);
        }
      `}</style>
    </>
  );
}
