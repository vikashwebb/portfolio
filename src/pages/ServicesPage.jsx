import { motion } from 'framer-motion';
import { Layout, Sparkles, Smartphone, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { services } from '../data/site';

const icons = {
  layout: Layout,
  sparkles: Sparkles,
  smartphone: Smartphone,
  code: Code2,
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        label="Services"
        title="What I can do for you"
        subtitle="End-to-end support from concept to launch — design, development, and polish."
      />

      <section className="section">
        <div className="container services-page">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.article
                key={service.id}
                className="services-page__block card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="services-page__head">
                  <div className="services-page__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h2>{service.title}</h2>
                    <p className="services-page__tagline">{service.description}</p>
                  </div>
                </div>
                <p className="services-page__body">{service.longDescription}</p>
                <div className="services-page__deliverables">
                  <span>Deliverables</span>
                  <ul>
                    {service.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}

          <div className="services-page__cta card">
            <h2>Ready to start?</h2>
            <p>Share your idea and we&apos;ll scope the right mix of design and development.</p>
            <Link to="/contact" className="btn btn-primary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .services-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .services-page__block {
          padding: 2rem;
        }
        .services-page__head {
          display: flex;
          gap: 1.25rem;
          margin-bottom: 1.25rem;
        }
        .services-page__icon {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: var(--accent-dim);
          color: var(--accent);
        }
        .services-page__head h2 {
          font-family: var(--font-display);
          font-size: 1.35rem;
          margin-bottom: 0.25rem;
        }
        .services-page__tagline {
          color: var(--text-muted);
          font-size: 0.95rem;
        }
        .services-page__body {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          max-width: 70ch;
        }
        .services-page__deliverables span {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .services-page__deliverables ul {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }
        .services-page__deliverables li {
          font-size: 0.85rem;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .services-page__cta {
          padding: 2.5rem;
          text-align: center;
          margin-top: 1rem;
        }
        .services-page__cta h2 {
          font-family: var(--font-display);
          margin-bottom: 0.5rem;
        }
        .services-page__cta p {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }
      `}</style>
    </main>
  );
}
