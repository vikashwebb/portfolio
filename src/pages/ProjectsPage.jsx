import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import { projects, projectsCopy } from '../data/site';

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
