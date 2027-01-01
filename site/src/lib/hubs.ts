export const hubs = [
  { name: 'Guides', path: '/read/guides/', icon: '📖' },
  { name: 'Blogs', path: '/blog/', icon: '📝' },
  { name: 'References', path: '/read/references/', icon: '📚' },
  { name: 'Tutorials', path: '/read/tutorials/', icon: '🛠️' },
  { name: 'Essays / Notes', path: '/read/essays/', icon: '💭' },
  { name: 'Case studies', path: '/read/case-studies/', icon: '📊' },
  { name: 'Reviews / Comparisons', path: '/read/reviews/', icon: '📈' },
  { name: 'Series', path: '/read/series/', icon: '🎬' }
].filter(hub => hub.path !== '');