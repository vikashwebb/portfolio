import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Github, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import { projects, projectsCopy, npmPackages, npmPackagesCopy } from '../data/site';

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        label={projectsCopy.label}
        title={projectsCopy.title}
        subtitle={projectsCopy.subtitle}
      />

      <section className="section">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="npm-packages">
        <div className="container">
          <p className="section-label">{npmPackagesCopy.label}</p>
          <h2 id="npm-packages" className="section-title">
            {npmPackagesCopy.title}
          </h2>
          <p className="section-subtitle">{npmPackagesCopy.subtitle}</p>

          <div className="npm-grid">
            {npmPackages.map((pkg, i) => (
              <motion.article
                key={pkg.name}
                className="npm-card card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="npm-card__head">
                  <span className="npm-card__icon" aria-hidden="true">
                    <Package size={20} />
                  </span>
                  <span className="npm-card__version">v{pkg.version}</span>
                </div>
                <h3 className="npm-card__name">{pkg.name}</h3>
                <p className="npm-card__desc">{pkg.description}</p>
                <ul className="npm-card__tags">
                  {pkg.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="npm-card__links">
                  <a href={pkg.npm} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={14} /> npm
                  </a>
                  <a href={pkg.repo} target="_blank" rel="noopener noreferrer">
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="projects-cta card">
            <div>
              <h2>Have a project in mind?</h2>
              <p>Let&apos;s scope the right mix of design and development.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Get in touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .projects-grid {
          display: grid;
          gap: 1.25rem;
        }
        @media (min-width: 640px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 960px) {
          .projects-grid { grid-template-columns: repeat(3, 1fr); }
        }
        .npm-grid {
          display: grid;
          gap: 1.25rem;
          margin-top: 2rem;
        }
        @media (min-width: 768px) {
          .npm-grid { grid-template-columns: repeat(2, 1fr); }
        }
        .npm-card {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          padding: 1.75rem;
        }
        .npm-card__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .npm-card__icon {
          width: 40px;
          height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: var(--accent-dim);
          color: var(--accent);
        }
        .npm-card__version {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--accent-strong);
          background: var(--accent-dim);
          border: 1px solid var(--accent-line);
          border-radius: 999px;
          padding: 0.25rem 0.6rem;
        }
        .npm-card__name {
          font-family: var(--font-mono);
          font-size: 1rem;
          color: var(--text);
          word-break: break-word;
        }
        .npm-card__desc {
          color: var(--text-muted);
          font-size: 0.9rem;
          flex: 1;
        }
        .npm-card__tags {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .npm-card__tags li {
          font-size: 0.72rem;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          color: var(--text-dim);
        }
        .npm-card__links {
          display: flex;
          gap: 1.25rem;
          margin-top: 0.35rem;
        }
        .npm-card__links a {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          color: var(--accent);
          transition: color 0.2s;
        }
        .npm-card__links a:hover { color: var(--accent-strong); }
        .projects-cta {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 2.25rem;
          margin-top: 2.5rem;
          border-radius: var(--radius-lg);
        }
        @media (min-width: 768px) {
          .projects-cta {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .projects-cta h2 {
          font-family: var(--font-display);
          font-size: 1.4rem;
          margin-bottom: 0.35rem;
        }
        .projects-cta p { color: var(--text-muted); }
      `}</style>
    </main>
  );
}
