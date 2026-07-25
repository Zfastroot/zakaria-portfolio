import { assetPath } from '../utils/assetPath.js'

export const projectDetails = [
  {
    slug: 'criov',
    title: 'Criov',
    eyebrow: 'Founder Project',
    summary:
      'Criov is an AI-powered quiz maker designed to help users generate quizzes, review attempts, analyze performance and share learning materials through a clean digital platform.',
    description:
      'I developed and managed Criov from the product idea through the technical implementation. The platform focuses on turning learning content into usable quiz experiences, then supporting the user with analytics, attempts tracking and sharing flows. The goal is to make educational content easier to test, measure and distribute through a practical SaaS experience.',
    role: 'Founder, product planner and full-stack developer',
    timeline: 'Aug. 2024 - Present',
    externalUrl: 'https://criov.com/',
    gallery: [
      {
        src: assetPath('/images/detail-criov-analyze.png'),
        alt: 'Criov analytics dashboard preview',
      },
      {
        src: assetPath('/images/detail-criov-hero.png'),
        alt: 'Criov AI powered quiz maker interface',
        featured: true,
      },
      {
        src: assetPath('/images/detail-criov-share.png'),
        alt: 'Criov sharing workflow preview',
      },
    ],
    features: [
      'AI-powered quiz generation from text context',
      'Multiple question types and difficulty selection',
      'Quiz attempts and performance analytics',
      'Sharing and reporting workflows for learning content',
    ],
    technologies: ['Full-stack development', 'Product planning', 'AI workflow', 'Web technologies'],
  },
  {
    slug: 'crm-aven',
    title: 'CRM Aven',
    eyebrow: 'Business Platform',
    summary:
      'CRM Aven is an all-in-one CRM and business management platform for small and medium-sized teams, combining project management, client tracking, finance and team operations.',
    description:
      'CRM Aven brings several business workflows into one interface: project planning, customer management, financial tracking, reporting, team coordination, messaging and operational follow-up. The product is positioned for small and medium businesses that need a practical workspace for organizing work and tracking performance without switching between many disconnected tools.',
    role: 'Full-stack product implementation and platform presentation',
    timeline: 'Business SaaS project',
    externalUrl: 'https://www.capterra.com/p/10022252/CRM-Aven/',
    gallery: [
      {
        src: assetPath('/images/detail-crm-aven-1.png'),
        alt: 'CRM Aven invoice and finance preview',
      },
      {
        src: assetPath('/images/detail-crm-aven-2.png'),
        alt: 'CRM Aven dashboard and mobile preview',
        featured: true,
      },
      {
        src: assetPath('/images/detail-crm-aven-3.png'),
        alt: 'CRM Aven mobile and CRM workflow preview',
      },
    ],
    features: [
      'CRM and customer management',
      'Project, task and team workflow tracking',
      'Finance, invoicing and reporting tools',
      'Messaging, HR and integrations in one product workspace',
    ],
    technologies: ['CRM', 'Project management', 'Finance tracking', 'Reporting', 'Team operations'],
  },
]

export function getProjectDetail(slug) {
  return projectDetails.find((project) => project.slug === slug)
}
