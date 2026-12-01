import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { site, contactCopy } from '../data/site';

const EMAILJS_SERVICE_ID = 'service_1wp73qg';
const EMAILJS_TEMPLATE_ID = 'template_880ycjm';
const EMAILJS_PUBLIC_KEY = 'Wr1p_JOLoNYLE_rxr';

export default function Contact({ fullPage = false }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async () => {
    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id={fullPage ? undefined : 'contact'}
      className={`section ${fullPage ? 'section--contact-page' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__wrapper card">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {!fullPage && (
              <>
                <p className="section-label">{contactCopy.title}</p>
                <h2 id="contact-heading" className="section-title">
                  Let&apos;s build something <span className="accent-text">great</span>
                </h2>
              </>
            )}
            {fullPage && <h2 id="contact-heading" className="sr-only">Contact form</h2>}
            <p className="section-subtitle">{contactCopy.subtitle}</p>
            <p className="contact__form-intro">{contactCopy.formIntro}</p>

            <ul className="contact__details">
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>{site.location}</span>
              </li>
            </ul>
          </motion.div>

          <motion.form
            ref={formRef}
            className="contact__form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Full Name"
                  {...register('name', {
                    required: 'Please enter your name',
                    maxLength: { value: 30, message: 'Please use 30 characters or less' },
                  })}
                />
                {errors.name && <span className="contact__error">{errors.name.message}</span>}
              </div>
              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="contact@you.com"
                  {...register('email', {
                    required: 'Please enter your email',
                    pattern: {
                      value: /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
                      message: 'Please enter a valid email address',
                    },
                  })}
                />
                {errors.email && <span className="contact__error">{errors.email.message}</span>}
              </div>
            </div>

            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="mobile">Phone</label>
                <input
                  id="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  {...register('mobile')}
                />
              </div>
              <div className="contact__field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Ex. New Project"
                  {...register('subject', {
                    required: 'Please enter a subject',
                    maxLength: { value: 75, message: 'Subject cannot exceed 75 characters' },
                  })}
                />
                {errors.subject && (
                  <span className="contact__error">{errors.subject.message}</span>
                )}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="Please write your message..."
                {...register('message', { required: 'Please enter a message' })}
              />
              {errors.message && <span className="contact__error">{errors.message.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              <Send size={18} aria-hidden="true" />
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'success' && (
              <p className="contact__status contact__status--ok" role="status">
                Thanks! Your message was sent — I&apos;ll reply within 24–48 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--err" role="alert">
                Something went wrong. Please email me directly at{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            )}
          </motion.form>
        </div>

        {!fullPage && (
          <p className="contact__footer-cta">{contactCopy.footerCta}</p>
        )}
      </div>

      <style>{`
        .section--contact-page {
          padding-top: 3rem;
        }
        .contact__wrapper {
          display: grid;
          gap: 3rem;
          padding: 2.5rem;
          border-radius: var(--radius-lg);
        }
        @media (min-width: 768px) {
          .contact__wrapper {
            grid-template-columns: 1fr 1.1fr;
            padding: 3rem;
          }
        }
        .contact__form-intro {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: 1rem;
        }
        .contact__details {
          list-style: none;
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .contact__details li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-muted);
        }
        .contact__details a:hover { color: var(--accent); }
        .contact__form {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .contact__row {
          display: grid;
          gap: 0.25rem 1rem;
        }
        @media (min-width: 520px) {
          .contact__row { grid-template-columns: 1fr 1fr; }
        }
        .contact__field label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          margin: 0.75rem 0 0.35rem;
        }
        .contact__field input,
        .contact__field textarea {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text);
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.2s;
        }
        .contact__field input:focus,
        .contact__field textarea:focus {
          outline: none;
          border-color: var(--accent);
        }
        .contact__error {
          display: block;
          margin-top: 0.35rem;
          font-size: 0.78rem;
          color: var(--error);
        }
        .contact__form > .btn {
          margin-top: 1.25rem;
          width: 100%;
        }
        .contact__form > .btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }
        @media (min-width: 480px) {
          .contact__form > .btn { width: auto; }
        }
        .contact__status {
          margin-top: 1rem;
          font-size: 0.9rem;
        }
        .contact__status--ok { color: var(--success); }
        .contact__status--err { color: var(--error); }
        .contact__status a { color: var(--accent); text-decoration: underline; }
        .contact__footer-cta {
          text-align: center;
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 52ch;
          margin: 2.5rem auto 0;
        }
      `}</style>
    </section>
  );
}
