import {
  Github,
  Twitter,
  LinkedIn,
  BlueSky,
  Discord,
} from '../components/ui/svgs'

export const navLinks = [
  {
    name: 'Home',
    url: '#home',
  },
  {
    name: 'Experience',
    url: '#experience',
  },
  {
    name: 'Projects',
    url: '#projects',
  },
  {
    name: 'Contact Us',
    url: '#contact',
  },
]

export const tags = [
  'Frontend Developer',
  'React Developer',
  'Next.js Developer',
  'TypeScript Developer',
  'Software Engineer',
]

export const skills = {
  frontend: {
    label: 'Frontend',
    skills: ['React', 'Nextdotjs', 'Typescript', 'Javascript', 'Html5', 'Css'],
  },
  backend: {
    label: 'Backend & Data',
    skills: ['Postgresql', 'Prisma', 'Firebase'],
  },
  testing: {
    label: 'Testing',
    skills: ['Playwright', 'Vitest'],
  },
}

export const experiences = [
  {
    position: 'Frontend / Product Engineer',
    company: 'QuoteMatey',
    duration: {
      from: 'MAR 26',
      to: 'PRESENT',
    },
    description: [
      'Developing an AI-powered SaaS quoting assistant using Next.js and TypeScript.',
      'Building responsive interfaces and AI-powered chat experiences.',
      'Implemented subscription management and billing using PayPal, PostgreSQL and Prisma ORM.',
    ],
  },
  {
    position: 'Associate Software Developer',
    company: 'Creowis Technologies Pvt. Ltd.',
    duration: {
      from: 'JUN 25',
      to: 'OCT 25',
    },
    description: [
      'Developed and maintained reusable frontend components using React, Next.js and Tailwind CSS.',
      'Worked with design systems to maintain UI consistency across projects.',
      'Contributed to projects involving Strapi CMS, GraphQL and Drupal CMS integrations.',
      'Participated in Agile and Scrum workflows, including sprint planning and reviews.',
      'Raised production-ready pull requests and collaborated through code reviews.',
      'Used conventional commits and Git workflows for version control.',
    ],
  },
  {
    position: 'UI Developer',
    company: 'Outhum Media Pvt. Ltd.',
    duration: {
      from: 'SEP 21',
      to: 'MAY 23',
    },
    description: [
      'Developed responsive web interfaces using Angular, HTML, CSS and JavaScript.',
      'Improved UI performance and page-loading experience.',
      'Contributed to approximately 25% higher user engagement through UI improvements.',
      'Helped reduce UI bugs by approximately 10% through debugging and interface improvements.',
      'Collaborated with cross-functional teams to deliver frontend requirements.',
    ],
  },
  {
    position: 'Python Trainee',
    company: 'Solitaire Infosys Inc.',
    duration: {
      from: 'JUN 20',
      to: 'JUL 20',
    },
    description: [
      'Developed a billing application using Python and Tkinter.',
      'Worked with Firebase Authentication during application development.',
      'Completed the Python training internship and received certification.',
    ],
  },
]

export const projects = [
  {
    name: 'PresenterCanvasOverlay',
    image:'/assets/Presenter-Canvas-Overlay-Demo.png',
    description:
      'A computer vision prototype that captures screen content or application windows and overlays a live camera feed. Uses OpenCV and MediaPipe for real-time visual processing.',
    tags: ['python', 'opencv', 'mediapipe', 'computer vision'],
    link: 'https://github.com/iamankeshsharma/PresenterCanvasOverlay',
  },
  {
    name: 'LittleBrother GUI',
    image:'/assets/LittleBrother-GUI-OSINT-Demo.png',
    description:
      'A graphical interface for LittleBrother, a CLI-based OSINT tool designed to support information research on individuals in France, Switzerland, Luxembourg and Belgium.',
    tags: ['osint', 'information gathering', 'gui application'],
    link: 'https://github.com/iamankeshsharma/LittleBrother-GUI-',
  },
  {
    name: 'VCAS - Voice Controlled Accessibility System',
    image:'/assets/VCAS-Demo.png',
    description:
      'A Python-based accessibility prototype combining speech recognition, OCR and LLM-based command interpretation for voice-driven interaction with Windows applications.',
    tags: ['python', 'speech recognition', 'ocr', 'llm', 'accessibility'],
    link: '',
  },
  {
    name: 'Canvas - Drawing Application',
    image:'/assets/White-Canvas-Demo.png',
    description:
      'An interactive drawing application supporting multiple shapes, freehand pencil drawing, and diagram creation. Built drawing functionality from scratch using the HTML Canvas API, handling coordinates and rendering without third-party libraries. Used React Context to share drawing state and coordinate interactions between toolbar and canvas components.',
    tags: ['react 19', 'tailwind css 4', 'html canvas api', 'react context'],
    link: 'https://github.com/iamankeshsharma/cautious-couscous',
    liveLink: 'https://whitecanvas.vercel.app/',
  },
  {
    name: 'Personal Blogging Website',
    image:'/assets/ChaiDrivenDev-Developer-Blog-Demo.png',
    description:
      'A personal blogging website built with Next.js and Strapi CMS using a headless CMS architecture. Deployed Strapi on Render and the Next.js frontend on Vercel. Used SSG and ISR with hourly revalidation to address Render cold starts and reduce repeated CMS requests.',
    tags: ['next.js', 'react', 'tailwind css', 'strapi', 'ssg', 'isr'],
    link: 'https://github.com/iamankeshsharma/symmetrical-octo-robot',
    liveLink: 'https://chaidrivendev.com/',
  },
  {
    name: 'Developer Portfolio',
    image:'/assets/Developer-Portfolio-Demo.png',
    description:
      'Designed and developed a personal portfolio from scratch, creating UI designs in Figma and building reusable frontend components. Integrated Cloudflare Turnstile for contact form spam protection and Discord to receive submissions without a paid email service.',
    tags: ['react 18', 'tailwind css 3', 'figma', 'cloudflare turnstile'],
    link: 'https://github.com/iamankeshsharma/urban-octo-train',
    liveLink: 'https://ankeshsde.vercel.app/',
  },
  {
    name: 'Weather App',
    image:'/assets/Weather-App-Demo.png',
    description:
      'A React-based weather application that fetches and displays city weather information using the OpenWeatherMap API.',
    tags: ['react', 'openweathermap', 'api integration'],
    link: 'https://github.com/iamankeshsharma/weather-app',
    liveLink: 'https://shayadmausam.vercel.app/',
  },
]

export const socialLinks = [
  {
    name: 'BlueSky',
    url: 'https://bsky.app/profile/iamankeshsharma.bsky.social',
    icon: BlueSky,
  },
  {
    name: 'Discord',
    url: 'https://discord.com/users/codewithchai',
    icon: Discord,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ankesh054/',
    icon: LinkedIn,
  },
  {
    name: 'Twitter',
    url: 'https://x.com/imankeshsharma',
    icon: Twitter,
  },
  {
    name: 'Github',
    url: 'https://github.com/iamankeshsharma',
    icon: Github,
  },
]
