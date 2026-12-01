import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { site, about } from '../data/site';

const profileRows = [
  ['name', site.name],
  ['role', site.title],
  ['based', site.location],
  ['focus', 'Web · Mobile · UI/UX'],
];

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
            <div className="about-page__content">
              <p className="section-label">Story</p>
              <h2 className="about-page__section-title">{about.story.title}</h2>
              {about.story.paragraphs.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}

              <p className="section-label about-page__label-spaced">Career</p>
              <h2 className="about-page__section-title">{about.mobile.title}</h2>
              {about.mobile.paragraphs.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}
            </div>

            <aside className="about-page__profile card" aria-label="Profile details">
              <div className="about-page__profile-head">
                <span className="term-dim">~/profile</span>
                <span className="about-page__status">
                  <i aria-hidden="true" /> available
                </span>
              </div>

              <dl className="about-page__profile-list">
                {profileRows.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <a className="about-page__profile-mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </aside>
          </div>

          <div className="about-page__stats-block">
            <p className="section-label">Track record</p>
            <div className="about-page__stats">
              {about.stats.map((stat) => (
                <div key={stat.label} className="about-page__stat card">
                  <span className="about-page__stat-value accent-text">{stat.value}</span>
                  <span className="about-page__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="about-page__highlights card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Focus</p>
            <h2 className="about-page__section-title">Focus areas</h2>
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
          gap: 3rem;
        }
        .about-page__intro {
          display: grid;
          gap: 2rem;
        }
        @media (min-width: 900px) {
          .about-page__intro {
            grid-template-columns: minmax(0, 1.4fr) minmax(260px, 1fr);
            align-items: start;
          }
        }
        .about-page__section-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 1.9rem);
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.15;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .about-page__content p {
          color: var(--text-muted);
          margin-bottom: 1rem;
          font-size: 1.05rem;
          max-width: 65ch;
        }
        .about-page__label-spaced {
          margin-top: 2.5rem;
        }

        /* Profile panel — terminal-style summary */
        .about-page__profile {
          padding: 1.5rem;
          font-family: var(--font-mono);
        }
        @media (min-width: 900px) {
          .about-page__profile {
            position: sticky;
            top: calc(var(--nav-height) + 1.5rem);
          }
        }
        .about-page__profile-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 0.9rem;
          border-bottom: 1px solid var(--border);
          font-size: 0.8rem;
        }
        .about-page__status {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--success);
          font-size: 0.72rem;
          text-transform: lowercase;
          white-space: nowrap;
        }
        .about-page__status i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--success);
          box-shadow: 0 0 0 3px rgba(163, 230, 53, 0.15);
        }
        .about-page__profile-list {
          list-style: none;
          margin: 0.5rem 0 0;
        }
        .about-page__profile-list div {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--border);
        }
        .about-page__profile-list div:last-child {
          border-bottom: none;
        }
        .about-page__profile-list dt {
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dim);
        }
        .about-page__profile-list dd {
          margin: 0;
          font-size: 0.85rem;
          color: var(--text);
          text-align: right;
        }
        .about-page__profile-mail {
          display: inline-block;
          margin-top: 1rem;
          font-size: 0.82rem;
          color: var(--accent);
          word-break: break-all;
          transition: color 0.2s;
        }
        .about-page__profile-mail:hover { color: var(--accent-strong); }

        .about-page__stats-block,
        .about-page__highlights {
          padding-top: 0.5rem;
        }
        .about-page__stats {
          display: grid;
          gap: 1rem;
          margin-top: 0.5rem;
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
        .about-page__stat-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .about-page__highlights {
          padding: 2rem;
        }
        .about-page__highlights .about-page__section-title {
          font-size: 1.35rem;
          margin-bottom: 1.25rem;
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
