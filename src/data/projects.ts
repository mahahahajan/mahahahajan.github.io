export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  title: string;
  year: string;
  status: string;
  stack: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  mediaBg?: string;
  hoverVideo?: string;
  placeholderTag?: string;
  hidden?: boolean;
  links: ProjectLink[];
}

export interface ArchiveProject {
  title: string;
  year: string;
  summary: string;
  links: ProjectLink[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'PulkFit2.0',
    year: '2026',
    status: 'Active',
    stack: 'Python',
    summary:
      'Second iteration of my personal workout generator — builds training sessions dynamically from previous lifts and history.',
    placeholderTag: 'PulkFit2.0 · screenshot soon',
    hidden: true,
    links: [{ label: 'GitHub', href: 'https://github.com/mahahahajan/PulkFit2.0' }],
  },
  {
    title: 'Dopamine Box',
    year: '2023',
    status: 'Project',
    stack: 'Dart · Flutter',
    summary:
      'Personal mobile experiment built in Flutter to capture quick sparks, wins, and feel-good moments in one lightweight box.',
    placeholderTag: 'Dopamine Box · screenshot soon',
    hidden: true,
    links: [{ label: 'GitHub', href: 'https://github.com/mahahahajan/dopamine_box' }],
  },
  {
    title: 'V2 (formerly ReAcsion)',
    year: '2021',
    status: 'Shipped',
    stack: 'Unity · iOS / Android',
    summary:
      'Bullet-hell reflex game rebuilt from scratch and shipped to both the App Store and Google Play in one week.',
    image: '/img/v2-phone.png',
    imageAlt: 'Mobile phone showing V2 (formerly ReAcsion) gameplay',
    imageFit: 'contain',
    mediaBg: '#09090b',
    hoverVideo: '/img/v2-preview.mp4',
    links: [
      { label: 'Demo', href: 'https://www.youtube.com/watch?v=IJpPXmS5CZ4' },
    ],
  },
  {
    title: 'Seed',
    year: '2019',
    status: 'Film',
    stack: 'Documentary',
    summary:
      'Co-starred in a Silicon Valley documentary following AngelHack Hackcelerator teams pitching VCs for seed funding.',
    image: '/img/seed.png',
    imageAlt: 'Movie poster for Seed: Three Minutes Can Change Your Life',
    imageFit: 'contain',
    mediaBg: '#09090b',
    links: [
      { label: 'YouTube Trailer', href: 'https://www.youtube.com/watch?v=4qyuHfRHLkc' },
      { label: 'Prime Video', href: 'https://www.amazon.com/Seed-Sabeen-Ali/dp/B07S51VJ16/' },
      { label: 'IMDb', href: 'https://www.imdb.com/title/tt6594148/' },
    ],
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: 'FunnyGoofySite',
    year: '2025',
    summary: 'Playful web sandbox experiment.',
    links: [{ label: 'GitHub', href: 'https://github.com/mahahahajan/FunnyGoofySite' }],
  },
  {
    title: 'TodayApp',
    year: '2022',
    summary: 'Flutter morning hub combining weather, outfit, water intake, and todos.',
    links: [{ label: 'GitHub', href: 'https://github.com/mahahahajan/TodayApp' }],
  },
  {
    title: 'Snowpocalypse',
    year: '2021',
    summary: 'Short choice-driven Twine text adventure about surviving the Texas blizzard.',
    links: [{ label: 'itch.io', href: 'https://mahahahajan.itch.io/snowpocalypse' }],
  },
  {
    title: 'Walk a Mile',
    year: '2021',
    summary: 'Browser-based awareness game exploring blindness and deafness.',
    links: [{ label: 'itch.io', href: 'https://rhia-a.itch.io/walk-a-mile' }],
  },
  {
    title: 'Cosmic Call',
    year: '2020',
    summary: 'Futuristic robot-vs-alien PvP game prototype built at UT Austin.',
    links: [
      { label: 'itch.io', href: 'https://mahahahajan.itch.io/' },
      {
        label: 'Demo',
        href: 'https://www.youtube.com/watch?v=eM20CELBhYw&t=1s&ab_channel=PulkitMahajan',
      },
    ],
  },
  {
    title: 'Simplicity',
    year: '2020',
    summary: 'Hardware-as-a-Service web app for collaborative engineering projects (EE 461L).',
    links: [{ label: 'GitHub', href: 'https://github.com/mahahahajan/WebApp' }],
  },
  {
    title: 'Fake News Detector',
    year: '2020',
    summary: 'Machine learning web app classifying news articles as real or fake (EE 460L).',
    links: [],
  },
  {
    title: 'Nomad',
    year: '2016–18',
    summary: 'B2B startup using neural networks to classify clothing and link retail partners.',
    links: [
      { label: 'Site', href: 'https://mahahahajan.github.io/NomadLandingPage/' },
      {
        label: 'Demo',
        href: 'https://drive.google.com/file/d/1eahJngBJ0ebM8_2-xOz0CLfl3_l855I3/view?usp=sharing',
      },
    ],
  },
];
