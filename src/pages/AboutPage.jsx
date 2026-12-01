import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { site, about } from '../data/site';

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        label="About"
        title={
          <>
            I&apos;m {site.name}, <span className="accent-text">{site.roleLine}</span>
          </>
        }
        subtitle={about.intro}
      />

      <section className="section">
        <div className="container about-page">
          <div className="about-page__intro">
            <div className="about-page__portrait-wrap card">
              <img
                src={about.portrait}
                alt={`${site.name} portrait`}
                className="about-page__portrait"
                loading="lazy"
              />
            </div>
            <div className="about-page__content">
              <h2 className="about-page__section-title">{about.story.title}</h2>
              {about.story.paragraphs.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}

              <h2 className="about-page__section-title">{about.mobile.title}</h2>
              {about.mobile.paragraphs.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}
            </div>
          </div>

          <div className="about-page__stats">
            {about.stats.map((stat) => (
              <div key={stat.label} className="about-page__stat card">
                <span className="about-page__stat-value accent-text">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <motion.div
            className="about-page__highlights card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Focus areas</h2>
            <ul>
              {about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <style>{`
        .about-page {
          display: grid;
          gap: 2.5rem;
        }
        .about-page__intro {
          display: grid;
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .about-page__intro {
            grid-template-columns: minmax(240px, 320px) 1fr;
            align-items: start;
          }
        }
        .about-page__portrait-wrap {
          overflow: hidden;
          padding: 0;
        }
        .about-page__portrait {
          width: 100%;
          height: 100%;
          max-height: 420px;
          object-fit: cover;
        }
        .about-page__section-title {
          font-family: var(--font-display);
          font-size: 1.35rem;
          margin: 2rem 0 1rem;
        }
        .about-page__section-title:first-child {
          margin-top: 0;
        }
        .about-page__content p {
          color: var(--text-muted);
          margin-bottom: 1rem;
          font-size: 1.05rem;
          max-width: 65ch;
        }
        .about-page__stats {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .about-page__stats { grid-template-columns: repeat(3, 1fr); }
        }
        .about-page__stat {
          padding: 1.5rem;
          text-align: center;
        }
        .about-page__stat-value {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 800;
          display: block;
          line-height: 1;
          margin-bottom: 0.35rem;
        }
        .about-page__stat span:last-child {
          font-size: 0.875rem;
          color: var(--text-muted);
        }
        .about-page__highlights {
          padding: 2rem;
        }
        .about-page__highlights h2 {
          font-family: var(--font-display);
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }
        .about-page__highlights ul {
          list-style: none;
          display: grid;
          gap: 0.65rem;
        }
        @media (min-width: 640px) {
          .about-page__highlights ul { grid-template-columns: repeat(2, 1fr); }
        }
        .about-page__highlights li {
          padding-left: 1.25rem;
          position: relative;
          color: var(--text-muted);
        }
        .about-page__highlights li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }
      `}</style>
    </main>
  );
}
