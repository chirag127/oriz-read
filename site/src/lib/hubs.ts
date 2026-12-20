// The guide hubs this page lists. Each hub is its own site under /blog/<slug>/ (subs/oriz-read-guides).
// Descriptions are short versions of each hub's own meta description (checked 2026-12-21).
import {
  BotIcon,
  BriefcaseIcon,
  Gamepad2Icon,
  GraduationCapIcon,
  HeartPulseIcon,
  HouseIcon,
  LandmarkIcon,
  LaptopIcon,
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
