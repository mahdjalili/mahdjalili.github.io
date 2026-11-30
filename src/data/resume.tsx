import { Icons } from '@/components/icons';
import { HomeIcon, NotebookIcon } from 'lucide-react';

export interface WorkRole {
  readonly title: string;
  readonly start: string;
  readonly end?: string;
  readonly location?: string;
  readonly badges?: readonly string[];
  readonly description?: string;
}

export interface WorkSubsidiary {
  readonly company: string;
  readonly href?: string;
  readonly logoUrl?: string;
  readonly location?: string;
  readonly badges?: readonly string[];
  readonly title: string;
  readonly start: string;
  readonly end?: string;
  readonly description?: string;
  readonly roles?: readonly WorkRole[];
}

export interface WorkExperienceItem {
  readonly company: string;
  readonly href?: string;
  readonly logoUrl?: string;
  readonly location: string;
  readonly badges?: readonly string[];
  readonly start: string;
  readonly end?: string;
  readonly title?: string;
  readonly description?: string;
  readonly roles?: readonly WorkRole[];
  readonly subsidiaries?: readonly WorkSubsidiary[];
}

export const DATA = {
  name: 'Mahdi Jalili',
  initials: 'MJ',
  url: 'https://www.linkedin.com/in/mahdi-jalili',
  location: 'Tehran, IR',
  locationLink: 'https://www.google.com/maps/place/Tehran,+Iran',
  description: 'Software Engineer & Full-Stack Developer',
  summary:
    'What started as a curiosity for how things work turned into a journey through engineering, startups, and creative tech. Over time, I found myself drawn not just to coding, but to building meaningful products—tools that help people express ideas, solve problems, or simply do things better.\n\n' +
    "From helping launch a platform for independent artists to contributing to an AI-driven image generation tool, I've explored how design, engineering, and creativity intersect. Along the way, I've worked with diverse teams, joined communities that push boundaries, and learned a lot about building in fast-moving, real-world environments.\n\n" +
    "These days, I'm focused on projects that are thoughtful, useful, and a little bit ambitious. If that resonates with you, feel free to reach out or connect on [LinkedIn](https://www.linkedin.com/in/mahdi-jalili).",
  avatarUrl: '/me.jpg',
  skills: [
    'TypeScript',
    'JavaScript',
    'React.js',
    'Next.js',
    'Server-Side Rendering (SSR)',
    'Static Site Generation (SSG)',
    'PWA',
    'React Native',
    'Expo',
    'Node.js',
    'Express.js',
    'Bun',
    'Elysia.js',
    'Python',
    'AntDesign',
    'Material UI',
    'CSS3',
    'Bootstrap 4',
    'Tailwind CSS',
    'React Query',
    'Formik',
    'Yup',
    'Mechatronics',
    'Robotics',
    'Image Processing',
    'Computer Vision',
    'AI',
    'Machine Learning',
    'Deep Learning',
    'Git',
    'GitHub',
    'GitLab',
    'Docker',
    'CI/CD',
    'SEO Optimization'
  ],
  navbar: [
    { href: '/', icon: HomeIcon, label: 'Home' },
    { href: '/blog', icon: NotebookIcon, label: 'Blog' }
  ],
  contact: {
    email: 'me@mahdi.im',
    tel: '+98 933 967 67 54',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/mahdjalili',
        icon: Icons.github,
        navbar: true
      },
      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/mahdi-jalili',
        icon: Icons.linkedin,
        navbar: true
      },
      X: {
        name: 'X',
        url: 'https://x.com/mahdjalili',
        icon: Icons.x,
        navbar: true
      },
      Telegram: {
        name: 'Telegram',
        url: 'https://t.me/mahdjalili',
        icon: Icons.telegram,
        navbar: false
      },
      Youtube: {
        name: 'Youtube',
        url: 'https://www.youtube.com/@mahdjalili',
        icon: Icons.youtube,
        navbar: false
      },
      Bluesky: {
        name: 'Bluesky',
        url: 'https://bsky.app/profile/mahdi.im',
        icon: Icons.bluesky,
        navbar: true
      },
      Email: {
        name: 'Send Email',
        url: 'mailto:me@mahdi.im',
        icon: Icons.email,
        navbar: true
      }
    }
  },

  work: [
    {
      company: 'Iran Center for Exchange of Currency and Gold',
      href: 'https://ice.ir',
      badges: [],
      location: 'Tehran, Iran',
      logoUrl: '/ice.jpg',
      start: '2025',
      roles: [
        {
          title: 'Backend Developer',
          start: 'March 2026'
        },
        {
          title: 'Frontend Developer',
          start: '2025',
          end: 'March 2026'
        }
      ]
    },
    {
      company: 'Tapsell',
      href: 'https://tapsell.ir',
      badges: [],
      location: 'Tehran, Iran',
      logoUrl: '/tapsell.jpeg',
      start: 'August 2023',
      end: 'May 2025',
      roles: [
        {
          title: 'Software Engineer',
          start: 'January 2024',
          end: 'May 2025',
          description:
            "Developed and maintained scalable front-end and web solutions to enhance user engagement and provide seamless experiences across Tapsell's advertising platforms."
        }
      ],
      subsidiaries: [
        {
          company: 'Pixy',
          href: 'https://pixy.ir',
          badges: [],
          location: 'Tehran, Iran',
          title: 'Startup Trailblazer & Frontend Developer',
          logoUrl: '/pixy.png',
          start: 'August 2023',
          end: 'April 2025',
          description:
            'Leading development of a comprehensive AI platform that provides unified access to advanced AI models in Persian. ' +
            'Implementing key features including AI-powered video subtitling, text-to-video conversion, image generation, ' +
            'and multilingual chatbot capabilities. Developed a robust file management system and ensured seamless multilingual ' +
            'support across all platform features, making AI tools accessible to Persian-speaking users.'
        }
      ]
    },
    {
      company: 'LinkShim',
      href: 'https://www.linkedin.com/company/linkshim',
      badges: [],
      location: 'Hamedan, Iran',
      title: 'Management Board & Board Director',
      logoUrl: '/linkshim.jpeg',
      start: 'August 2023',
      end: 'March 2024',
      description:
        'At LinkShim, I was part of an all-student dream team building a platform where students and entrepreneurs could connect, collaborate, and grow! 🌱'
    },
    {
      company: 'Paydar Poolad Pishro',
      href: 'https://paydar-co.com',
      badges: [],
      location: 'Tehran, Iran',
      logoUrl: '/paydar-poolad-pishro.png',
      start: 'December 2020',
      end: 'June 2023',
      subsidiaries: [
        {
          company: 'Siliconamma | سیلیکون امّا',
          href: 'https://siliconamma.ir',
          badges: [],
          location: 'Tehran, Iran',
          title: 'Podcast Host',
          logoUrl: '/siliconamma.jpeg',
          start: 'March 2021',
          end: 'June 2023',
          description:
            'Hosted and produced insightful podcasts discussing cutting-edge tech trends and their impact, fostering a growing tech-savvy community.'
        },
        {
          company: 'Tarhvar',
          href: 'https://tarhvar.com',
          badges: [],
          location: 'Tehran, Iran',
          title: 'Startup Trailblazer & Frontend Developer',
          logoUrl: '/tarhvar.jpeg',
          start: 'December 2020',
          end: 'May 2023',
          description:
            'At Tarhvar, I helped launch a platform that empowers artists to turn their designs into merchandise and build their own online stores! Joining in the early days, I tackled both technical challenges and the fast-paced world of a growing startup.'
        }
      ]
    },
    {
      company: 'Ponisha',
      href: 'https://ponisha.ir',
      badges: [],
      location: 'Tehran, Iran',
      title: 'Frontend Developer at Barnam',
      logoUrl: '/barnam.jpg',
      start: 'September 2020',
      end: 'December 2020',
      description:
        'While working at Barnam, I was involved in building a dynamic digital platform that enhanced student-teacher-counselor interactions, improving accessibility and engagement in education.'
    }
  ] satisfies readonly WorkExperienceItem[],
  education: [
    {
      school: 'Islamic Azad University, Science and Research Branch',
      href: 'https://srb.iau.ir',
      degree: '',
      logoUrl: '/srbiau.png',
      start: '2026',
      end: 'Present'
    },
    {
      school: 'Hamedan University of Technology',
      href: 'https://hut.ac.ir',
      degree: 'Bachelor of Engineering - BE, Computer Engineering',
      logoUrl: '/hut.jpeg',
      start: '2020',
      end: '2026'
    },
    {
      school: 'Technorobiran Robotics College',
      href: 'https://technorobiran.com',
      degree: 'Mechatronics, Robotics, and Automation Engineering',
      logoUrl: '/technorobiran.png',
      start: '2014',
      end: '2019'
    }
  ],
  certifications: [
    {
      title: 'CS50x Puzzle Day 2025',
      issuer: 'Harvard University',
      date: 'April 2025',
      credentialId: '7c9bdedb-8f89-4193-a44f-892176963970',
      href: 'https://cs50.harvard.edu/certificates/7c9bdedb-8f89-4193-a44f-892176963970',
      logoUrl: '/certificates/harvard.svg',
      image: '/certificates/cs50x-puzzle-day-2025.png'
    },
    {
      title: 'CS50x Puzzle Day 2024',
      issuer: 'Harvard University',
      date: 'April 2024',
      credentialId: '0f618a83-9011-424a-b9c7-578059000b9f',
      href: 'https://cs50.harvard.edu/certificates/0f618a83-9011-424a-b9c7-578059000b9f',
      logoUrl: '/certificates/harvard.svg',
      image: '/certificates/cs50x-puzzle-day-2024.png'
    },
    {
      title: 'CS50x Puzzle Day 2023',
      issuer: 'Harvard University',
      date: 'April 2023',
      credentialId: 'd5a18a63-d01e-499f-9a8d-c8d4bd48588c',
      href: 'https://cs50.harvard.edu/certificates/d5a18a63-d01e-499f-9a8d-c8d4bd48588c',
      logoUrl: '/certificates/harvard.svg',
      image: '/certificates/cs50x-puzzle-day-2023.png'
    }
  ],
  projects: [
    {
      title: 'Pixy - Persian AI Platform',
      href: 'https://pixy.ir',
      dates: 'August 2023 - April 2025',
      active: false,
      description:
        'Comprehensive AI platform providing unified access to advanced AI models in Persian, featuring AI-powered video subtitling, text-to-video conversion, image generation, multilingual chatbot capabilities, and a robust file management system.',
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'PWA',
        'AI'
      ],
      links: [
        {
          type: 'Website',
          href: 'https://pixy.ir',
          icon: <Icons.globe className="size-3" />
        }
      ],
      image: '',
      video: ''
    },
    {
      title: 'Aksaz - AI Product Photo Editor',
      href: 'https://aksaz.ir',
      dates: 'November 2024',
      active: false,
      description:
        'An AI-powered online editor built for GenX 2024 that gives product images a studio-quality look with drag-and-drop scene arrangements and generated backgrounds for e-commerce and advertising.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Canvas', 'AI'],
      links: [
        {
          type: 'Website',
          href: 'https://aksaz.ir',
          icon: <Icons.globe className="size-3" />
        }
      ],
      image: '',
      video: ''
    },
    {
      title: 'Tarhvar Merchandise Platform',
      href: 'https://tarhvar.com',
      dates: 'December 2020 - May 2023',
      active: false,
      description:
        'Launched a platform that empowered artists to monetize their designs by turning them into merchandise and building their own online stores. Solved performance bottlenecks with SSR in Next.js and created a seamless, responsive user interface.',
      technologies: [
        'Next.js',
        'React',
        'Styled Components',
        'Material UI',
        'Node.js',
        'PostgreSQL'
      ],
      links: [
        {
          type: 'Website',
          href: 'https://tarhvar.com',
          icon: <Icons.globe className="size-3" />
        }
      ],
      image: '',
      video: ''
    },
    {
      title: 'Educational Platform for Barnam',
      href: '',
      dates: 'September 2020 - December 2020',
      active: false,
      description:
        'Developed a dynamic digital platform connecting students, teachers, and counselors to improve accessibility and engagement in education. Built a responsive front-end using Bootstrap 4 and CSS3.',
      technologies: ['Bootstrap 4', 'CSS3', 'JavaScript'],
      links: [],
      image: '',
      video: ''
    }
  ],
  awards: [
    {
      title: 'RoboCup Asia-Pacific 2018 — 1st Place for Superteam',
      dates: 'December 2018',
      location: 'Kish, Iran',
      issuer: 'RoboCup Asia-Pacific',
      description: 'Team: Barcode · League: RCJ Soccer Open',
      image: '/awards/robocup-ap.png',
      links: []
    },
    {
      title: 'RoboCup Asia-Pacific 2018 — 3rd Place for Individual',
      dates: 'December 2018',
      location: 'Kish, Iran',
      issuer: 'RoboCup Asia-Pacific',
      description: 'Team: Barcode · League: RCJ Soccer Open',
      image: '/awards/robocup-ap.png',
      links: []
    },
    {
      title: 'JuniorCup 11 (FaraCup) — 1st Place for Superteam',
      dates: 'March 2018',
      location: 'Tehran, Iran',
      issuer: 'Farzanegan 4 Highschool',
      description: 'Team: Barcode-TRI · League: RCJ Soccer Open',
      image: '/awards/robocup-junior.png',
      links: []
    },
    {
      title: 'JuniorCup 11 (FaraCup) — 2nd Place for Individual',
      dates: 'March 2018',
      location: 'Tehran, Iran',
      issuer: 'Farzanegan 4 Highschool',
      description: 'Team: Barcode-TRI · League: RCJ Soccer Open',
      image: '/awards/robocup-junior.png',
      links: []
    },
    {
      title: 'RoboCup Asia-Pacific 2017 — 1st Place',
      dates: 'December 2017',
      location: 'Bangkok, Thailand',
      issuer: 'RoboCup Asia-Pacific',
      description: 'Team: Barcode-TRI · League: RCJ Soccer Open',
      image: '/awards/robocup-ap.png',
      links: []
    },
    {
      title: 'IranOpen 2017 — 1st Place for Superteam',
      dates: 'April 2017',
      location: 'Tehran, Iran',
      issuer: 'Iranian RoboCup Regional Committee and Qazvin Azad University',
      description: 'Team: Barcode-TRI · League: RCJ Soccer Open',
      image: '/awards/iranopen.png',
      links: []
    },
    {
      title: 'FarzCup 6 — 1st Place for Superteam',
      dates: 'March 2017',
      location: 'Tehran, Iran',
      issuer: 'Farzanegan 1 Highschool',
      description: 'Team: Barcode-TRI · League: RCJ Soccer Open',
      image: '/awards/robocup-junior.png',
      links: []
    }
  ],
  recommendations: [
    {
      author: 'Yones Sohrabi',
      role: 'Software Engineer @ Baham · Co-Founder of LinkShim',
      avatarUrl: '/people/yones-sohrabi.jpg',
      href: 'https://www.linkedin.com/in/yonessohrabi',
      quote:
        "I've had the pleasure of working alongside Mehdi for four years, and during that time, I've always been impressed by his skills and character. Mehdi is a seriously talented programmer, and you can always count on him to get things done. Whatever task you give him, he'll deliver it on time with high quality and great attention to detail.\n\n" +
        "Not only is he super smart, but he's also incredibly hardworking and always pushing himself to learn and improve. He makes the most of every opportunity to grow.\n\n" +
        "If you're looking for someone who's not just a professional colleague but also a true friend and reliable partner, I highly recommend Mehdi."
    }
  ]
};
