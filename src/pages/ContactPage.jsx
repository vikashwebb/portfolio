import Contact from '../components/Contact';
import PageHeader from '../components/PageHeader';
import { contactCopy } from '../data/site';

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        label={contactCopy.title}
        title="Let's build something great"
        subtitle={contactCopy.subtitle}
      />
      <Contact fullPage />
    </main>
  );
}
