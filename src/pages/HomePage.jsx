import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layout, Sparkles, Smartphone, Code2, User } from 'lucide-react';
import Hero from '../components/Hero';
import BuildLog from '../components/BuildLog';
import ProjectCard from '../components/ProjectCard';
import { site, services, collaborate, projects } from '../data/site';
import { reveals } from '../lib/motion';

const serviceIcons = { layout: Layout, sparkles: Sparkles, smartphone: Smartphone, code: Code2 };

const quickLinks = [
  { to: '/about', label: 'About me', desc: 'Background, stats & approach', icon: User },
  { to: '/services', label: 'All services', desc: 'Full service breakdown', icon: Code2 },
  { to: '/contact', label: 'Contact', desc: 'Start a project together', icon: ArrowRight },
];

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="section" aria-labelledby="services-preview">
        <div className="container">
          <BuildLog
            path="~/services"
            label="What I ship"
            lines={['$ ls ./services', '✓ web-ui mobile e-commerce performance']}
          >
            <h2 id="services-preview" className="section-title">
              What I can help you with
            </h2>
            <p className="section-subtitle">
              {site.headline} Based in {site.location}.
            </p>
          </BuildLog>

          <motion.div
            className="home-services"
            initial={reveals.rise.initial}
            whileInView={reveals.rise.inView}
            viewport={{ once: true }}
          >
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              return (
                <motion.article
                  key={s.id}
                  className="home-services__card card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="home-services__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
          <Link to="/services" className="btn btn-ghost home-cta">
            <span className="term-prompt" /> all services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Selected projects hidden for now — uncomment to show again.
      <section className="section" aria-labelledby="work-preview">
        <div className="container">
          <p className="section-label">Work</p>
          <h2 id="work-preview" className="section-title">
            Selected projects
          </h2>
          <p className="section-subtitle">
            React Native apps and frontend builds for retail, fashion, and consumer brands.
          </p>
          <div className="home-work">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <Link to="/projects" className="btn btn-ghost home-cta">
            <span className="term-prompt" /> all projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      */}

      <section className="section section--alt" aria-labelledby="explore">
        <div className="container">
          <p className="section-label">Explore</p>
          <h2 id="explore" className="section-title">
            Everything in one portfolio
          </h2>
          <p className="section-subtitle">
            Browse dedicated pages for full details — or ask the assistant in the corner.
          </p>
          <div className="home-grid">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="home-grid__link card">
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.desc}</span>
                  </div>
                  <ArrowRight size={18} className="home-grid__arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section home-collab" aria-labelledby="collab">
        <div className="container home-collab__inner card">
          <div>
            <p className="section-label">{collaborate.title}</p>
            <h2 id="collab" className="section-title">
              {collaborate.description}
            </h2>
          </div>
          <Link to="/contact" className="btn btn-primary">
            {collaborate.cta} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        .home-services {
          display: grid;
          gap: 1rem;
          margin-top: 2.5rem;
        }
        @media (min-width: 640px) {
          .home-services { grid-template-columns: repeat(2, 1fr); }
        }
        .home-services__card {
          padding: 1.5rem;
        }
        .home-services__icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: var(--accent-dim);
          color: var(--accent);
          margin-bottom: 1rem;
        }
        .home-services__card h3 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          margin-bottom: 0.4rem;
        }
        .home-services__card p {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .home-cta {
          margin-top: 2rem;
        }
        .home-work {
          display: grid;
          gap: 1.25rem;
          margin-top: 2rem;
        }
        @media (min-width: 640px) {
          .home-work { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 960px) {
          .home-work { grid-template-columns: repeat(3, 1fr); }
        }
        .section--alt {
          background: var(--bg-elevated);
          border-block: 1px solid var(--border);
        }
        .home-grid {
          display: grid;
          gap: 1rem;
          margin-top: 2rem;
        }
        @media (min-width: 640px) {
          .home-grid { grid-template-columns: repeat(2, 1fr); }
        }
        .home-grid__link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          color: var(--text);
        }
        .home-grid__link strong {
          display: block;
          font-family: var(--font-display);
          margin-bottom: 0.2rem;
        }
        .home-grid__link span {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .home-grid__arrow {
          margin-left: auto;
          color: var(--accent);
          flex-shrink: 0;
        }
        .home-collab__inner {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 2.5rem;
          border-radius: var(--radius-lg);
        }
        @media (min-width: 768px) {
          .home-collab__inner {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
      `}</style>
    </main>
  );
}
