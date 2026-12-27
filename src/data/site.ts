export const siteConfig = {
  name: 'Pulkit Mahajan',
  initials: 'PM',
  handle: 'mahahahajan',
  title: 'Pulkit Mahajan — Software Engineer',
  description:
    "I'm an Emmy-winning Software Engineer, with a B.S. in Electrical and Computer Engineering. Outside of work, I like to over-engineer the simple things, read good books, and explore NYC.",
  email: 'pulkit8.mahajan@gmail.com',
  resumeUrl: '/CurrentResume.pdf',
  lastUpdated: 'Dec 2026',
  goodreads: {
    userId: '173842369',
    profileUrl: 'https://www.goodreads.com/user/show/173842369-pulk',
  },
  statusRows: [
    { label: 'Role', value: 'SDE 2 @ Amazon' },
    { label: 'City', value: 'New York City' },
    { label: 'Side Quest', value: 'The 1000lb club' },
    {
      label: 'Last read',
      value: 'Cold Wind — Andrew Givler',
      href: 'https://www.goodreads.com/user/show/173842369-pulk',
      linkLabel: 'Goodreads',
    },
    // { label: 'Watching', value: 'TBD' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/mahahahajan' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mahahahajan/' },
    { label: 'Instagram', href: 'https://www.instagram.com/mahahahajan/' },
    { label: 'X', href: 'https://twitter.com/mahahahajan' },
    { label: 'Facebook', href: 'https://www.facebook.com/mahahahajan' },
    { label: 'itch.io', href: 'https://mahahahajan.itch.io/' },
  ],
} as const;
