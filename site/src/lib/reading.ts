// Only link a format when it has a published collection and a real destination.
export const PUBLISHED_READING_CATEGORIES = [
  { label: 'Guides', description: 'Practical guides organized into topic hubs and areas.', href: '/guides/', action: 'Browse guides' },
  { label: 'Blogs', description: 'Personal essays, news takes and short notes.', href: '/blog/', action: 'Browse blogs' },
  { label: 'Series', description: 'P2P lending from basics to due diligence: a ten-part guide series, with more P2P guides.', href: '/guides/invest/p2p/', action: 'Explore the P2P series' },
];

export const UNAVAILABLE_READING_CATEGORIES = [
  { label: 'Reference', description: 'No separate reference collection is published.' },
  { label: 'Tutorials', description: 'No separate tutorials collection is published.' },
  { label: 'Case studies', description: 'No separate case studies collection is published.' },
  { label: 'Reviews/Comparisons', description: 'No separate reviews or comparisons collection is published.' },
];
