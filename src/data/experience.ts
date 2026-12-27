export interface ExperienceItem {
  org: string;
  role: string;
  dates: string;
  location?: string;
}

export const experience: ExperienceItem[] = [
  {
    org: 'Amazon Ads',
    role: 'Software Development Engineer II',
    dates: '2022 – Present',
    location: 'New York City',
  },
  {
    org: 'IBM',
    role: 'Cloud & Cognitive Developer',
    dates: '06/2020 – 12/2020',
  },
  {
    org: 'ZineOne',
    role: 'Node.js Product Dev Intern',
    dates: '06/2019 – 08/2019',
  },
  {
    org: 'Nomad',
    role: 'CTO & Cofounder',
    dates: '06/2016 – 08/2018',
  },
  {
    org: 'Independent',
    role: 'Computer Science Teacher (K–12)',
    dates: '06/2015 – 08/2018',
  },
  {
    org: 'BirdEye',
    role: 'Web Development Intern',
    dates: '06/2017 – 08/2017',
  },
];

export const honors: string[] = [
  'Emmy Award — Software Engineering',
  'Best App — CodeDay Bay Area 2016',
  'Best Overall App & Best Use of WebRTC — AT&T Public Safety Hackathon',
  'Second Place — AngelHacks SV 2016',
  'Most Useful App — PubNub 2015 Hackathon',
  'Most Entrepreneurial — CodeDay Bay Area 2015',
];
