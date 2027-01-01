import homeData from '../../content/pages/home.json';
import teamData from '../../content/pages/team.json';
import aboutData from '../../content/pages/about.json';
import servicesData from '../../content/pages/services.json';
import contactData from '../../content/pages/contact.json';
import generalData from '../../content/settings/general.json';
import { BlogPost, BlogFAQ } from './blogs';

// Auto-import strictly from the new folder collections
const caseStudyModules = import.meta.glob('../../content/case-studies/*.json', { eager: true });
const blogModules = import.meta.glob('../../content/blogs/*.json', { eager: true });

export interface TeamContent {
  breadcrumb?: string;
  page_title?: string;
  intro?: string;
  founder_pill?: string;
  cta_text?: string;
  show_strike_team: boolean;
  founder: {
    name: string;
    title: string;
    image: string;
    bio_paragraphs: string[];
    quote?: string;
    stats: string[];
  };
  council: {
    badge: string;
    title: string;
    unit: string;
    description: string;
  };
  strike_team: {
    badge: string;
    title: string;
    unit: string;
    description: string;
  };
}

export interface HomeContent {
  hero_badge: string;
  hero_headline: string;
  hero_sub: string;
  hero_cta: string;
  about_title: string;
  about_content?: string;
  explore_arsenal_cta?: string;
  services?: Array<{ title: string; desc: string }>;
  founder_section?: {
    badge: string;
    name: string;
    image?: string;
    bio_paragraphs: string[];
    quote: string;
  };
  infographics?: {
    challenge_image: string;
    challenge_alt: string;
    answer_image: string;
    answer_alt: string;
  };
  how_we_work?: {
    title: string;
    subtitle: string;
    path1: {
      label: string;
      title: string;
      description: string;
      list_heading: string;
      items: string[];
      best_for_label: string;
      best_for_text: string;
    };
    path2: {
      label: string;
      title: string;
      description: string;
      list_heading: string;
      categories: Array<{
        title: string;
        items: string[];
      }>;
      best_for_label: string;
      best_for_text: string;
    };
    path3?: {
      label: string;
      title: string;
      description: string;
      list_heading: string;
      categories: Array<{
        title: string;
        items: string[];
      }>;
      best_for_label: string;
      best_for_text: string;
    };
    closing_line: string;
  };
  proof_of_precision?: {
    badge: string;
    title: string;
    subtitle: string;
  };
  clearing_the_fog?: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  engagement_battle?: {
    badge: string;
    title: string;
    subtitle: string;
    card_a: {
      label: string;
      title: string;
      points: string[];
      cta: string;
    };
    card_b: {
      label: string;
      title: string;
      description: string;
      cta: string;
    };
  };
}

export interface AboutContent {
  breadcrumb: string;
  title: string;
  intro_line: string;
  highlight_bold: string;
  highlight_text: string;
  paragraphs: string[];
  tagline: string;
  cta_text: string;
  cta_subtext: string;
}

export interface ServicesContent {
  arsenal_badge: string;
  arsenal_title: string;
  arsenal_subtitle: string;
  services: Array<{
    id: string;
    icon_type?: string;
    title: string;
    scope: string;
    description: string;
    tags: string[];
  }>;
}

export interface ContactContent {
  breadcrumb: string;
  title: string;
  subtitle: string;
  direct_box: {
    title: string;
    subtitle: string;
    whatsapp_label: string;
    whatsapp_display: string;
    whatsapp_url: string;
    phone_label: string;
    phone_display: string;
    phone_href: string;
    email_label: string;
    email_display: string;
    response_sla: string;
  };
  brief_box: {
    badge: string;
    title: string;
    description: string;
    bullets: string[];
    cta_text: string;
  };
}

export interface SiteSettings {
  site_name: string;
  logo_text: string;
  email: string;
  phone: string;
}

export interface DossierItem {
  id: string;
  slug: string;
  title: string;
  featured?: boolean;
  outcome?: string;
  subtitle: string;
  category?: string;
  scope?: string;
  clientNote?: string;
  tags?: string[];
  status?: string;
  heroImages?: string[];
  context: string;
  challenge: string;
  concept: string;
  executionHeading?: string;
  executionText?: string;
  execution?: string[];
  tableHeading?: string;
  whatChangedTable?: string;
  impactTable?: {
    headers: string[];
    rows: string[][];
  };
  advantageHeading?: string;
  advantage: string;
}

export const getSiteSettings = (): SiteSettings => generalData as SiteSettings;
export const getHomeContent = (): HomeContent => homeData as HomeContent;
export const getTeamContent = (): TeamContent => teamData as TeamContent;
export const getAboutContent = (): AboutContent => aboutData as AboutContent;
export const getServicesContent = (): ServicesContent => servicesData as ServicesContent;
export const getContactContent = (): ContactContent => contactData as ContactContent;

/**
- Clean Folder Loader:
- Reads exclusively from content/case-studies/*.json
 */
export const getDossiers = (): DossierItem[] => {
  const list: DossierItem[] = [];

  for (const path in caseStudyModules) {
    const mod = (caseStudyModules[path] as any).default || caseStudyModules[path];
    if (mod && (mod.slug || mod.title)) {
      list.push(mod as DossierItem);
    }
  }

  return list.sort((a, b) => (a.id || '').localeCompare(b.id || ''));
};

function formatInline(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function markdownToHtml(md: string): string {
  if (!md) return '';
  if (/<[a-z][\s\S]*>/i.test(md)) return md;

  const lines = md.split('\n');
  const htmlParts: string[] = [];
  let paragraphBuffer: string[] = [];
  let tableBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      const text = paragraphBuffer.join(' ').trim();
      if (text) {
        htmlParts.push(`<p>${formatInline(text)}</p>`);
      }
      paragraphBuffer = [];
    }
  };

  const flushTable = () => {
    if (tableBuffer.length === 0) return;

    const parseRow = (row: string) =>
      row
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => formatInline(cell.trim()));

    // Filter out separator lines like | :--- | :--- |
    const dataRows = tableBuffer.filter(
      (line) => !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim())
    );

    if (dataRows.length > 0) {
      const headerCells = parseRow(dataRows[0]);
      const bodyRows = dataRows.slice(1).map(parseRow);

      const thead = `<thead><tr>${headerCells.map((c) => `<th>${c}</th>`).join('')}</tr></thead>`;
      const tbody =
        bodyRows.length > 0
          ? `<tbody>${bodyRows
              .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
              .join('')}</tbody>`
          : '';

      htmlParts.push(`<div class="table-wrapper"><table>${thead}${tbody}</table></div>`);
    }

    tableBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      flushTable();
      flushParagraph();
      continue;
    }

    // Detect Markdown table row
    if (line.startsWith('|') && line.endsWith('|')) {
      flushParagraph();
      tableBuffer.push(line);
      continue;
    } else if (tableBuffer.length > 0) {
      flushTable();
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      htmlParts.push(`<h1>${line.slice(2).trim()}</h1>`);
    } else if (line.startsWith('## ')) {
      flushParagraph();
      htmlParts.push(`<h2>${line.slice(3).trim()}</h2>`);
    } else if (line.startsWith('### ')) {
      flushParagraph();
      htmlParts.push(`<h3>${line.slice(4).trim()}</h3>`);
    } else if (line.startsWith('- ')) {
      flushParagraph();
      htmlParts.push(`<p>&bull; ${formatInline(line.slice(2).trim())}</p>`);
    } else {
      paragraphBuffer.push(line);
    }
  }

  flushTable();
  flushParagraph();
  return htmlParts.join('\n');
}

export const getContentBlogs = (): BlogPost[] => {
  const posts: BlogPost[] = [];
  let counter = 1;

  for (const path in blogModules) {
    const fileContent = (blogModules[path] as any).default || blogModules[path];
    if (!fileContent || !fileContent.slug) continue;

    const faqs: BlogFAQ[] = (fileContent.faq || []).map((f: any) => ({
      question: f.question || '',
      answer: f.answer || ''
    }));

    const faqJson = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer }
      }))
    };

    const formattedDate = fileContent.date 
      ? new Date(fileContent.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : '15 May 2026';

    posts.push({
      id: String(counter++).padStart(2, '0'),
      slug: fileContent.slug,
      category: fileContent.category || 'GROWTH',
      title: fileContent.title || '',
      metaTitle: fileContent.title || '',
      metaDesc: fileContent.description || '',
      excerpt: fileContent.description || '',
      image: fileContent.image || '',
      date: formattedDate,
      readTime: '6 MIN READ',
      htmlContent: markdownToHtml(fileContent.body || ''),
      faqs,
      faqJson
    });
  }

  return posts;
};
