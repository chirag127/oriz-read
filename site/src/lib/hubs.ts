// The guide hubs this page lists. Each hub is its own site under /blog/<slug>/ (subs/oriz-read-guides).
// Descriptions are short versions of each hub's own meta description (checked 2026-12-21).
import {
  BookIcon,
  BotIcon,
  BriefcaseIcon,
  Building2Icon,
  FileIcon,
  FileText,
  Gamepad2Icon,
  GitBranchIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  HouseIcon,
  LandmarkIcon,
  LaptopIcon,
  NewspaperIcon,
  PlaneIcon,
  ReceiptIcon,
  ScaleIcon,
  ShirtIcon,
  StoreIcon,
  TractorIcon,
  TrendingUpIcon,
  UsersIcon,
  UtensilsIcon,
} from 'lucide-react';
import type { ComponentType } from 'react';

export interface Hub {
  slug: string;
  name: string;
  about: string;
  icon: ComponentType<{ className?: string }>;
}

export interface HubGroup {
  label: string;
  hubs: Hub[];
}

export const HUB_GROUPS: HubGroup[] = [
  {
    label: 'Money',
    hubs: [
      { slug: 'banking', name: 'Banking', about: 'Bank accounts, UPI, loans, credit scores, cards and insurance.', icon: LandmarkIcon },
      { slug: 'invest', name: 'Invest', about: 'Investing and personal finance, with global comparisons.', icon: TrendingUpIcon },
      { slug: 'tax', name: 'Tax', about: 'Income tax, capital gains, TDS, ITR filing, NRI tax and GST.', icon: ReceiptIcon },
    ],
  },
  {
    label: 'Work',
    hubs: [
      { slug: 'careers', name: 'Careers', about: 'Salaries, offers, job changes and the Labour Codes.', icon: BriefcaseIcon },
      { slug: 'business', name: 'Business', about: 'GST, MSME registration, business loans and creator income.', icon: StoreIcon },
    ],
  },
  {
    label: 'Life',
    hubs: [
      { slug: 'gov', name: 'Gov and law', about: 'IDs, schemes, RTI, consumer rights and everyday law.', icon: ScaleIcon },
      { slug: 'health', name: 'Health', about: 'Health, fitness, mental health and healthcare access.', icon: HeartPulseIcon },
      { slug: 'family', name: 'Family', about: 'Family money, paperwork, parenting, senior care and pets.', icon: UsersIcon },
      { slug: 'home', name: 'Home', about: 'Property, land records, home repair, farming and environment.', icon: HouseIcon },
      { slug: 'food', name: 'Food', about: 'Cooking technique, food labels and regional cuisines.', icon: UtensilsIcon },
      { slug: 'style', name: 'Style', about: 'Clothes, jewellery and gold, skincare, hair and grooming.', icon: ShirtIcon },
      { slug: 'livestock', name: 'Livestock', about: 'Cattle, buffalo, goat and poultry care, feed and schemes.', icon: TractorIcon },
    ],
  },
  {
    label: 'Learn and tech',
    hubs: [
      { slug: 'learn', name: 'Learn', about: 'Exams, study skills, languages, science and culture.', icon: GraduationCapIcon },
      { slug: 'tech', name: 'Tech', about: 'Phones, laptops, Wi-Fi, backups, privacy and scam defence.', icon: LaptopIcon },
      { slug: 'ai', name: 'AI', about: 'AI assistants, coding agents, local models and AI pricing.', icon: BotIcon },
    ],
  },
  {
    label: 'Travel and leisure',
    hubs: [
      { slug: 'travel', name: 'Travel', about: 'Trains, flights, FASTag, visas, customs and travel money.', icon: PlaneIcon },
      { slug: 'leisure', name: 'Leisure', about: 'Streaming, games, chess, crafts, photography and music.', icon: Gamepad2Icon },
    ],
  },
];

export const hubHref = (slug: string): string => `/blog/${slug}/`;

/**
 * Text-content categories published on /read/, distinct from the guide hubs which live under /blog/.
 *
 * Each category only appears on the landing page and in the header/sidebar/footer when it has actual
 * published content and a real destination. Categories with no content (empty `items`) are excluded.
 * Guides stays under /blog/ so existing URLs keep working.
 */
export interface Category {
  key: string;
  label: string;
  href: string;
  about: string;
  icon: ComponentType<{ className?: string }>;
  items: { label: string; href: string }[];
}

export const CATEGORIES: Category[] = [
  {
    key: 'guides',
    label: 'Guides',
    href: '/blog/',
    about: 'Step-by-step guide hubs grouped by topic — money, work, health, law, travel, tech and more.',
    icon: BookIcon,
    items: HUB_GROUPS.flatMap((g) => g.hubs.map((h) => ({ label: h.name, href: hubHref(h.slug) }))),
  },
  {
    key: 'blogs',
    label: 'Blogs',
    href: '/blog/progress/',
    about: 'Published posts across the guide areas and the Oriz home page.',
    icon: NewspaperIcon,
    items: [],
  },
  {
    key: 'references',
    label: 'References',
    href: '/tools/',
    about: 'Quick-reference facts, tables and lookups for everyday use.',
    icon: FileIcon,
    items: [],
  },
  {
    key: 'tutorials',
    label: 'Tutorials',
    href: '/notes/',
    about: 'Hands-on walkthroughs that build something end to end.',
    icon: FileText,
    items: [],
  },
  {
    key: 'essays-notes',
    label: 'Essays & notes',
    href: '/notes/',
    about: 'Longer-form writing and collected notes on money, health and work.',
    icon: BookIcon,
    items: [],
  },
  {
    key: 'case-studies',
    label: 'Case studies',
    href: '/tools/',
    about: 'Real examples of money, health and work decisions worked through.',
    icon: Building2Icon,
    items: [],
  },
  {
    key: 'reviews-comparisons',
    label: 'Reviews & comparisons',
    href: '/tools/',
    about: 'Side-by-side comparisons of cards, loans, phones, plans and services.',
    icon: GitBranchIcon,
    items: [],
  },
  {
    key: 'series',
    label: 'Series',
    href: '/blog/progress/',
    about: 'Multi-part guides released across the guide areas.',
    icon: FileText,
    items: [],
  },
];

/**
 * Categories with real published content and a real destination. Guides and Blogs are separate categories
 * when both exist; no category appears without content. Called by the landing page, header, sidebar
 * and footer so the same set is represented consistently.
 */
export const publishedCategories = (): Category[] => CATEGORIES.filter((c) => c.items.length > 0);
