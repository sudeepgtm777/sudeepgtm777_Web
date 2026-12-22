import { Icons } from '@/components/icons';
import { HomeIcon } from 'lucide-react';

export const DATA = {
  name: 'Sudeep Gautam',
  initials: 'SG',
  url: 'https://www.sudeepgautam777.com.np',
  location: 'Nepal',
  locationLink: 'https://www.google.com/maps/place/Nepal',
  description: 'Full-Stack Engineer | Web, Mobile, AI & System Design',
  summary:
    "I'm Sudeep Gautam — a full-stack engineer shipping web and React Native apps, with day-to-day work in backend and API development: building, integrating, testing, and debugging services. I collaborate on open-source and product work across web and mobile, and I'm focused on scaling backend systems with solid engineering practices. I love building things that solve real-world problems, and I ship with Git as part of that process.",
  avatarUrl: '/SudeepPP3.png',
  favIcon: '/favicon.svg',
  skills: [
    'React',
    'Next.js',
    'Typescript',
    'Redux',
    'Zustand',
    'Node.js',
    'Express',
    'API Development',
    'Integration',
    'Unit Testing',
    'Debugging',
    'MongoDB',
    'Postgres',
    'Docker',
    'Tailwind',
    'AWS(EC2 & s3)',
    'Git',
    'Cloudflare Workers',
    'Prisma',
    'JavaScript',
    'HTML',
    'CSS',
    'React Native',
    'MySQL',
    'C',
    'C++',
    'Postman',
  ],
  navbar: [{ href: '/', icon: HomeIcon, label: 'Home' }],
  contact: {
    email: '',
    tel: '',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/sudeepgtm777',
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/sudeepgtm777',
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: 'X',
        url: 'https://x.com/sudeepgtm777',
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: 'Send Email',
        url: '#',
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: 'SADA Creatives',
      href: 'https://sadacreatives.com',
      badges: [] as string[],
      location: 'Remote',
      title: 'Fullstack Developer, Remote',
      logoUrl: '/logos/sada.png',
      start: 'May 2025',
      end: 'Present',
      description:
        'Building and shipping full-stack features for client products. Working across the stack with modern web technologies in a remote role.',
    },
  ],
  communityWork: [] as {
    company: string;
    href: string;
    badges: readonly string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string;
  }[],
  education: [
    {
      school: 'Butwal Multiple Campus',
      href: '',
      degree: 'Bsc.CSIT',
      logoUrl: '/TU.svg',
      start: '2022',
      end: '2026',
    },
    {
      school: 'Kalika Manavagyan',
      href: '',
      degree: '+2 Science',
      logoUrl: '/Kalika.jpg',
      start: '2020',
      end: '2022',
    },
    {
      school: 'Kalika Manavagyan',
      href: '',
      degree: 'SEE',
      logoUrl: '/Kalika.jpg',
      start: '',
      end: '2020',
    },
  ],
  projects: [
    {
      title: 'Antaryami',
      href: 'https://antaryami.com.au/',
      dates: '2025 - Present',
      active: true,
      description:
        'Vedic astrology platform for Kundali charts, Jyotishi consultations, matching, Panchang, and AI chart Q&A — in English and Nepali.',
      technologies: [
        'Next.js',
        'Typescript',
        'Tailwind',
        'Shadcn',
        'React',
        'Node.js',
        'Postgres',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://antaryami.com.au/',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Play Store',
          href: 'https://play.google.com/store/apps/details?id=com.antaryami.app',
          icon: <Icons.play className='size-3' />,
        },
      ],
      image: '/projects/Antaryami.png',
      video: '',
    },
    {
      title: 'Soham Inner Calm',
      href: 'https://sohaminnercalm.com',
      dates: '2025 - Present',
      active: true,
      description:
        'Meditation and mindfulness platform for courses, challenges, guided sessions, and AI-assisted inner work — bridging scalable product systems with human depth.',
      technologies: [
        'Next.js',
        'Typescript',
        'Tailwind',
        'Shadcn',
        'Lucide',
        'React',
        'Node.js',
        'Postgres',
        'Docker',
        'Git',
        'GitHub',
        'GitLab',
        'GitLab CI/CD',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://sohaminnercalm.com',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'App Store',
          href: 'https://apps.apple.com/au/app/soham-innercalm/id6763493866',
          icon: <Icons.apple className='size-3' />,
        },
      ],
      image: '/projects/sohaminnercalm.png',
      video: '',
    },
    {
      title: 'Sada Creatives',
      href: 'https://sadacreatives.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'In-house design and software studio for websites, applications, and interfaces — designed, built, and shipped by one team.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://sadacreatives.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/SadaCreatives.png',
      video: '',
    },
    {
      title: 'Guided Anxiety Meditation',
      href: 'https://guidedanxietymeditation.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Free guided meditations and breathing tools for anxiety — short sessions to settle the body and slow the mind, no app needed.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://guidedanxietymeditation.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/GuidedAnxietyMeditation.png',
      video: '',
    },
    {
      title: 'Prakash Bhattarai',
      href: 'https://prakashbhattarai.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Community hub for meditation, Jyotish, courses, and spiritual communities — discover groups or apply to start your own.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://prakashbhattarai.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/PrakashBhattari.png',
      video: '',
    },
    /* {
      title: 'Meditation for Beginners',
      href: 'https://meditationforbeginners.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Beginner meditation platform with Anahat Naad and AUM — courses, events, and community to start a quieter inner practice.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://meditationforbeginners.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/MeditationForBeginners.png',
      video: '',
    }, */
    /* {
      title: 'Singing Bowl Australia',
      href: 'https://singingbowlaustralia.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Tibetan singing bowls and sound baths — listen free, book a session, and explore bowls in Australia.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://singingbowlaustralia.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/SingingBowlAustralia.png',
      video: '',
    }, */
    {
      title: 'Soham Collective',
      href: 'https://sohamcollective.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Australian company building meditation, Vedic astrology, and community products that help people slow down, look inward, and grow together.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://sohamcollective.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/SohamCollective.png',
      video: '',
    },
    {
      title: 'Guided Sleep Meditation',
      href: 'https://guidedsleepmeditation.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Free sleep meditations, Yoga Nidra, and calming sleep sounds to quiet a busy mind and help you drift off — no app needed.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://guidedsleepmeditation.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/GuidedSleepMeditation.png',
      video: '',
    },
    /* {
      title: 'Spiritual Coaching Guide',
      href: 'https://spiritualcoachingguide.com/',
      dates: '2025 - Present',
      active: true,
      description:
        'Clear, honest guidance on spiritual awakening, meditation, and finding the right support — grounded, practical, and without the hype.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://spiritualcoachingguide.com/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/SpiritualCoachingGuide.png',
      video: '',
    },
    {
      title: 'Zen Osho Energy',
      href: 'https://zenoshoenergy.com.au/',
      dates: '2025 - Present',
      active: true,
      description:
        'Hypnotherapy in Canberra and online to ease anxiety and stress, break unwanted habits, and build lasting confidence.',
      technologies: ['Next.js', 'Typescript', 'Tailwind', 'React'],
      links: [
        {
          type: 'Website',
          href: 'https://zenoshoenergy.com.au/',
          icon: <Icons.globe className='size-3' />,
        },
      ],
      image: '/projects/ZenoshoEnergy.png',
      video: '',
    }, */
    {
      title: 'DineFlow',
      href: 'https://dine-flow-gamma-one.vercel.app',
      dates: '2026',
      active: true,
      description:
        'Restaurant and hotel operations app for QR dine-in ordering, kitchen tickets, POS checkout, table/room bookings, and daily sales.',
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Redux',
        'Tailwind',
        'Express',
        'MongoDB',
        'Cloudinary',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://dine-flow-gamma-one.vercel.app',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: 'https://github.com/sudeepgtm777/DineFlow',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '/projects/DineFlow.png',
      video: '',
    },
    {
      title: 'Portfolio Prisma Postgres',
      href: 'https://github.com/sudeepgtm777/Portfolio-PrismaPostgres',
      dates: 'Dec 2025',
      active: true,
      description:
        'Personal portfolio with a markdown blog and GitHub-authenticated comments, backed by Prisma ORM and PostgreSQL.',
      technologies: [
        'Next.js',
        'TypeScript',
        'Prisma',
        'PostgreSQL',
        'Tailwind',
        'Better Auth',
        'React Markdown',
      ],
      links: [
        {
          type: 'Source',
          href: 'https://github.com/sudeepgtm777/Portfolio-PrismaPostgres',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '/projects/Portfolio-PrismaPostgres.png',
      video: '',
    },
    {
      title: 'Jobs',
      href: 'https://jobs-r4qu.vercel.app/',
      dates: 'Sep 2025',
      active: true,
      description:
        'Job board for developers — browse listings, post openings, and manage accounts with a React frontend and Express/Mongo backend.',
      technologies: [
        'React',
        'Vite',
        'Tailwind',
        'React Router',
        'Express',
        'MongoDB',
        'JWT',
        'Node.js',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://jobs-r4qu.vercel.app/',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: 'https://github.com/sudeepgtm777/Jobs',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '/projects/Jobs.png',
      video: '',
    },
    {
      title: 'TravelEase',
      href: 'https://https://travel-ease-bice.vercel.app',
      dates: 'Jul 2025',
      active: true,
      description:
        'Tour booking platform for Nepal trips with auth, Stripe payments, and Jaccard-similarity recommendations from booking history.',
      technologies: [
        'Node.js',
        'Express',
        'MongoDB',
        'Pug',
        'Stripe',
        'JWT',
        'JavaScript',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://travel-ease-bice.vercel.app',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: 'https://github.com/sudeepgtm777/TravelEase',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '/projects/travelEase.png',
      video: '',
    },
  ],
};
