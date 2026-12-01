import {
  site,
  about,
  services,
  skillGroups,
  collaborate,
  contactCopy,
} from '../data/site';

function matchAny(text, keywords) {
  return keywords.some((k) => text.includes(k));
}

export function getChatReply(rawInput) {
  const q = rawInput.trim().toLowerCase();
  if (!q) return null;

  if (matchAny(q, ['hello', 'hi', 'hey', 'namaste'])) {
    return `Hi! I'm Vikash's portfolio assistant. Ask about services, skills, projects, blog, or how to get in touch.`;
  }

  if (matchAny(q, ['who', 'about', 'introduce', 'yourself', 'background', 'bio', 'story'])) {
    return `${site.name} is ${site.roleLine} based in ${site.location}.\n\n${about.intro}\n\n${about.story.paragraphs[0]}`;
  }

  if (matchAny(q, ['service', 'offer', 'do for', 'hire', 'web design', 'ui', 'ux', 'app', 'development'])) {
    const list = services.map((s) => `• **${s.title}** — ${s.description}`).join('\n');
    return `Services:\n\n${list}`;
  }

  if (matchAny(q, ['skill', 'stack', 'tech', 'tool', 'react', 'vue', 'tailwind', 'javascript'])) {
    const list = skillGroups.map((g) => `**${g.name}:** ${g.skills.join(', ')}`).join('\n');
    return `Skills & software:\n\n${list}`;
  }

  if (matchAny(q, ['blog', 'medium', 'article', 'write'])) {
    return `Vikash writes on Medium: ${site.social.medium}\n\nVisit the Blog page for latest posts.`;
  }

  if (matchAny(q, ['contact', 'email', 'reach', 'message', 'talk', 'collaborate', 'phone'])) {
    return `${contactCopy.subtitle}\n\n**Email:** ${site.email}\n**Phone:** ${site.phone}\n**Location:** ${site.location}`;
  }

  if (matchAny(q, ['location', 'where', 'noida', 'delhi', 'india'])) {
    return `${site.name} is based in ${site.location} (${site.region}) and works with clients remotely.`;
  }

  if (matchAny(q, ['available', 'freelance', 'full-time', 'open'])) {
    return `${site.availability}. Email ${site.email} or call ${site.phone}.`;
  }

  if (matchAny(q, ['github', 'linkedin', 'social', 'codepen'])) {
    return `Links:\n• GitHub: ${site.social.github}\n• LinkedIn: ${site.social.linkedin}\n• CodePen: ${site.social.codepen}\n• Medium: ${site.social.medium}`;
  }

  return `I can help with **about**, **services**, **skills**, **blog**, and **contact**. Try: "What services do you offer?" or "What is your email?"`;
}

export const chatWelcome = `Ask me anything about ${site.name} — experience, skills, services, or how to collaborate.`;
