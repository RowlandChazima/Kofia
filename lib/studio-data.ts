import type { StaticImageData } from 'next/image';
import amaraPortrait from '@/src/assets/images/client_portrait_amara_1797693682883.jpg';
import tomasPortrait from '@/src/assets/images/client_portrait_tomas_1797693682374.jpg';
import linneaPortrait from '@/src/assets/images/client_portrait_linnea_1797693683171.jpg';
import noonThumbnail from '@/src/assets/images/work_noon_brand_identity_1797694694643.jpg';
import solisThumbnail from '@/src/assets/images/work_solis_web_design_1797694696825.jpg';
import kovaThumbnail from '@/src/assets/images/work_kova_motion_design_1797694697123.jpg';
import monopressThumbnail from '@/src/assets/images/work_monopress_illustration_1797694698253.jpg';

/**
 * ============================================================================
 * KOFiA Studio Content Configuration
 * Edit copy, projects, services, testimonials, or FAQs right here without
 * touching layout markup.
 * ============================================================================
 */

export type ServiceDiscipline =
  | 'Brand Identity'
  | 'Web Design'
  | 'Motion'
  | 'Illustration';

export const STUDIO_INFO = {
  name: 'KOFiA',
  email: 'hello@kofia.studio',
  logoIconPath: '/assets/aistudio/1797693010604_f029d87f.png',
  linkedinUrl: 'https://www.linkedin.com',
  instagramUrl: 'https://www.instagram.com',
  copyrightYear: 2026,
} as const;

export const CLIENT_MARKS = [
  { name: 'KOVA', style: 'tracking-[0.18em] font-extrabold' },
  { name: 'Solis Audio', style: 'tracking-tight font-bold' },
  { name: 'NOON', style: 'tracking-[0.26em] font-extrabold' },
  { name: 'Verve Lab', style: 'tracking-tight font-bold' },
  { name: 'MONOPRESS', style: 'tracking-[0.12em] font-extrabold' },
] as const;

export const ABOUT_STATS = [
  {
    value: '40+',
    label: 'Brands, sites & campaigns shipped',
  },
  {
    value: '7+',
    label: 'Years designing independently',
  },
] as const;

export interface WorkProject {
  id: string;
  title: string;
  client: string;
  year: string;
  discipline: ServiceDiscipline;
  tagline: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  thumbnail: StaticImageData;
  thumbnailAlt: string;
}

export const SELECTED_WORK: WorkProject[] = [
  {
    id: 'noon-roasters',
    title: 'Noon Coffee Roasters',
    client: 'Noon Coffee Co.',
    year: '2026',
    discipline: 'Brand Identity',
    tagline: 'A chunky, shelf-ready visual system for an urban specialty roaster.',
    summary:
      'Noon needed an identity that stood out in crowded specialty grocers without leaning on muted minimalism. I built a bold black-and-cobalt typographic system, custom stamp marks, and modular packaging guidelines built to scale across twelve seasonal roasts.',
    deliverables: ['Logo & Wordmark', 'Packaging System', 'Brand Guidelines'],
    outcome: '+62% wholesale stockist inquiries within 90 days of relaunch',
    thumbnail: noonThumbnail,
    thumbnailAlt:
      'Noon Coffee Roasters matte black coffee bags and white cups with brand-blue graphic sleeves',
  },
  {
    id: 'solis-sound',
    title: 'Solis Audio Launch Site',
    client: 'Solis Acoustic Labs',
    year: '2026',
    discipline: 'Web Design',
    tagline: 'High-contrast direct-to-consumer flagship built for mobile-first drops.',
    summary:
      'Designed an editorial, color-blocked product showcase and pre-order experience for Solis Audio’s debut portable studio monitor. Every section was paced for thumb-scrolling clarity, bold typographic specs, and frictionless checkout.',
    deliverables: ['UX & Art Direction', 'Responsive UI Design', 'Design System'],
    outcome: '3.4x higher mobile conversion rate vs. previous storefront',
    thumbnail: solisThumbnail,
    thumbnailAlt:
      'Solis Audio responsive color-block web design showcased on a matte black laptop and smartphone',
  },
  {
    id: 'kova-motion',
    title: 'Kova Brand Reel & Kinetic Kit',
    client: 'Kova Payments',
    year: '2025',
    discipline: 'Motion',
    tagline: 'Snappy 2D motion language and launch film for a fintech rebrand.',
    summary:
      'Translated Kova’s refreshed static identity into a playful, unmistakable motion toolkit. From a 45-second hero launch film to reusable kinetic typography templates, the system gave their social and product teams instant visual consistency.',
    deliverables: ['Launch Film', 'Kinetic Type Templates', 'Motion Playbook'],
    outcome: '1.8M organic launch views across LinkedIn and Instagram',
    thumbnail: kovaThumbnail,
    thumbnailAlt:
      'Kova kinetic brand film frame showing bold black, white, cream, and electric blue motion graphics',
  },
  {
    id: 'monopress-characters',
    title: 'MonoPress Editorial Spot Series',
    client: 'MonoPress Publishing',
    year: '2025',
    discipline: 'Illustration',
    tagline: 'A 30-piece flat character and spot illustration library for digital essays.',
    summary:
      'Created a distinctive black, white, and cobalt ink illustration language for MonoPress’s flagship technology and culture columns—giving every story an ownable visual hook without relying on generic stock photography.',
    deliverables: ['Character System', '30 Editorial Spot Illustrations', 'Icon Library'],
    outcome: '+41% average article scroll depth across illustrated features',
    thumbnail: monopressThumbnail,
    thumbnailAlt:
      'MonoPress playful flat editorial character illustrations in ink black and cobalt blue on cream paper',
  },
];

export interface ServiceItem {
  id: string;
  title: ServiceDiscipline;
  description: string;
  theme: 'black' | 'blue' | 'cream';
  iconKey: 'palette' | 'layout' | 'play' | 'pen';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Memorable logos, bold color systems, and no-fluff brand guidelines that make your business impossible to mistake for anyone else.',
    theme: 'black',
    iconKey: 'palette',
  },
  {
    id: 'web-design',
    title: 'Web Design',
    description:
      'Fast, personality-packed websites designed mobile-first so visitors actually stop scrolling, understand what you do, and reach out.',
    theme: 'blue',
    iconKey: 'layout',
  },
  {
    id: 'motion',
    title: 'Motion',
    description:
      'Crisp kinetic typography, logo reveals, and punchy launch visuals that bring static identities to life across web and social.',
    theme: 'cream',
    iconKey: 'play',
  },
  {
    id: 'illustration',
    title: 'Illustration',
    description:
      'Custom characters, spot illustrations, and flat visual worlds crafted to give your brand an unmistakable signature look.',
    theme: 'black',
    iconKey: 'pen',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  photo: StaticImageData;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'amara-osei',
    quote:
      'Before working with KOFiA, our brand looked just like every other specialty roaster on the shelf. Within four weeks we had a bold, playful identity and packaging system that doubled our wholesale inquiries right out of the gate.',
    name: 'Amara Osei',
    title: 'Founder',
    company: 'Noon Coffee Roasters',
    photo: amaraPortrait,
    initials: 'AO',
  },
  {
    id: 'tomas-lindholm',
    quote:
      'Working directly with a solo founder meant zero agency telephone and razor-sharp creative instincts. The mobile-first site KOFiA designed for our launch turned casual browsers into pre-order buyers from day one.',
    name: 'Tomas Lindholm',
    title: 'Head of Product',
    company: 'Solis Acoustic Labs',
    photo: tomasPortrait,
    initials: 'TL',
  },
  {
    id: 'linnea-berg',
    quote:
      'KOFiA gave our editorial platform an illustration and motion voice we truly own. Every piece felt effortless, witty, and completely aligned with our readers—zero filler, all craft.',
    name: 'Linnea Berg',
    title: 'Editorial Director',
    company: 'MonoPress Publishing',
    photo: linneaPortrait,
    initials: 'LB',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'how-projects-work',
    question: 'What is it like working with a solo studio?',
    answer:
      'You work directly with me from our first intro call through final file handoff—no account managers, no surprise handoffs to junior teams. I take on a small handful of clients at a time so every project gets focused, senior-level attention.',
  },
  {
    id: 'single-or-bundle',
    question: 'Can I book just one service, or do we need a full package?',
    answer:
      'Both work great. Plenty of clients come to me for a standalone Brand Identity, a focused Illustration set, or a Web Design sprint, while others bundle Identity + Web + Motion so everything launches in one cohesive rhythm.',
  },
  {
    id: 'typical-timeline',
    question: 'How long does a typical project take?',
    answer:
      'Most Brand Identity or Illustration sprints wrap in 2 to 4 weeks. Full Brand + Web Design engagements typically take 4 to 6 weeks, with clear weekly milestones and zero black-box disappearing acts.',
  },
  {
    id: 'pricing-structure',
    question: 'How do you price your projects?',
    answer:
      'Every project is quoted at a transparent flat project fee based on scope and deliverables—never unpredictable hourly billing. Once you share your goals, I send back a clear 1-page proposal with timeline, milestones, and fixed pricing within 48 hours.',
  },
  {
    id: 'getting-started',
    question: 'How soon can we kick off?',
    answer:
      'I usually book projects 2 to 3 weeks ahead. Hit the contact button below with a quick note about what you are building and your target launch date, and I will reply with open calendar slots.',
  },
];
