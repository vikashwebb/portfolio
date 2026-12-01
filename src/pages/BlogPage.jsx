import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { site } from '../data/site';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(site.mediumFeed)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.items?.slice(0, 12) || []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const extractImage = (html) => {
    const match = html?.match(/<img[^>]+src="([^">]+)"/);
    return match ? match[1] : null;
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  return (
    <main>
      <PageHeader
        label="Blog"
        title="Writing on Medium"
        subtitle="Articles and notes on web development, mobile apps, and design."
      />

      <section className="section section--blog">
        <div className="container">
          <a
            href={site.social.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost blog-medium-link"
          >
            Follow on Medium <ExternalLink size={16} />
          </a>

          {loading && (
            <div className="blog-grid" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="blog-card card blog-skeleton">
                  <div className="blog-skeleton__img" />
                  <div className="blog-card__body">
                    <div className="blog-skeleton__line blog-skeleton__line--date" />
                    <div className="blog-skeleton__line blog-skeleton__line--title" />
                    <div className="blog-skeleton__line blog-skeleton__line--title short" />
                  </div>
                </div>
              ))}
            </div>
          )}
          {error && (
            <p className="blog-status">
              Could not load posts.{' '}
              <a href={site.social.medium} target="_blank" rel="noopener noreferrer">
                Read on Medium
              </a>
            </p>
          )}

          {!loading && !error && (
            <div className="blog-grid">
              {posts.map((post, i) => {
                const thumb = extractImage(post.description);
                return (
                  <motion.a
                    key={post.guid || post.link}
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blog-card card"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                  >
                    {thumb ? (
                      <img src={thumb} alt="" className="blog-card__img" loading="lazy" />
                    ) : (
                      <div className="blog-card__placeholder" aria-hidden="true" />
                    )}
                    <div className="blog-card__body">
                      <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time>
                      <h2>{post.title}</h2>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <style>{`
        .section--blog { padding-top: 2rem; }
        .blog-medium-link { margin-bottom: 2rem; }
        .blog-status {
          color: var(--text-muted);
          text-align: center;
          padding: 3rem 0;
        }
        .blog-status a { color: var(--accent); }
        .blog-grid {
          display: grid;
          gap: 1.25rem;
        }
        @media (min-width: 640px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 900px) {
          .blog-grid { grid-template-columns: repeat(3, 1fr); }
        }
        .blog-card {
          overflow: hidden;
          padding: 0;
          color: inherit;
        }
        .blog-card__img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }
        .blog-card__placeholder {
          height: 180px;
          background: var(--bg-elevated);
        }
        .blog-card__body {
          padding: 1.25rem;
        }
        .blog-card__body time {
          font-size: 0.75rem;
          color: var(--accent);
        }
        .blog-card__body h2 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          margin-top: 0.5rem;
          line-height: 1.35;
        }

        /* Skeleton loader */
        .blog-skeleton {
          padding: 0;
          pointer-events: none;
        }
        .blog-skeleton__img {
          height: 180px;
          background: var(--bg-elevated);
        }
        .blog-skeleton__line {
          height: 0.85rem;
          border-radius: 999px;
          background: var(--bg-elevated);
          margin-bottom: 0.6rem;
        }
        .blog-skeleton__line--date {
          width: 35%;
          height: 0.7rem;
        }
        .blog-skeleton__line--title {
          width: 90%;
          height: 1rem;
          margin-top: 1rem;
        }
        .blog-skeleton__line--title.short {
          width: 60%;
        }
        .blog-skeleton__img,
        .blog-skeleton__line {
          position: relative;
          overflow: hidden;
        }
        .blog-skeleton__img::after,
        .blog-skeleton__line::after {
          content: '';
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(244, 242, 236, 0.06),
            transparent
          );
          animation: blog-shimmer 1.6s ease infinite;
        }
        @keyframes blog-shimmer {
          100% { transform: translateX(100%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .blog-skeleton__img::after,
          .blog-skeleton__line::after {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
