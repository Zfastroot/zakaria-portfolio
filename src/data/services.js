import {
  BrainCircuit,
  Clapperboard,
  Code2,
  MonitorSmartphone,
  Rocket,
  ServerCog,
  Sparkles,
  Wrench,
} from 'lucide-react'

export const services = [
  {
    slug: 'full-stack-development',
    icon: MonitorSmartphone,
    title: 'Full-Stack Development',
    shortDescription:
      'Web apps, mobile apps, desktop apps and custom digital solutions for entrepreneurs and businesses.',
    summary:
      'I build complete software products across web, mobile and desktop, from the user interface to the backend logic, database structure and deployment.',
    description:
      'This service is for entrepreneurs, startups and small businesses that need a real working product, not just a visual mockup. I can help turn an idea into a web application, mobile application, desktop tool, dashboard, management platform or custom business workflow.',
    applicationType: 'Web, mobile, desktop and custom software development',
    problem:
      'Many businesses know the problem they want to solve, but they need someone who can translate it into a usable technical product with a clean interface, reliable logic and practical delivery.',
    workflow:
      'We define the problem, map the core features, choose the right platform, build the interface and application logic, connect data and APIs, test the product, then prepare it for launch or internal use.',
    deliverables: [
      'Responsive web applications and dashboards',
      'Mobile application interfaces and cross-platform app concepts',
      'Desktop apps for internal operations and business management',
      'Backend APIs, database design and authentication flows',
      'Admin panels, portals, CRM tools and workflow systems',
      'Deployment support, documentation and future improvement planning',
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Laravel', 'MongoDB', 'MySQL', 'Flutter'],
    relatedProjects: ['CRM Aven', 'Fhamni Academy', 'GoChat Mobile Application', 'StockPilot'],
  },
  {
    slug: 'ai-data-science',
    icon: BrainCircuit,
    title: 'AI & Data Science',
    shortDescription:
      'AI solutions, data science workflows, intelligent automation, model testing and business insight systems.',
    summary:
      'I create AI-powered features and data workflows that help products analyze information, automate repetitive tasks and generate useful insights.',
    description:
      'This service covers practical AI and data work: integrating AI APIs, testing pretrained models, preparing datasets, building intelligent assistants, extracting information from documents, creating dashboards and turning raw data into decisions.',
    applicationType: 'AI integration, data science and intelligent automation',
    problem:
      'Companies often have data, documents or repetitive processes but no clear way to use AI safely and practically inside their daily workflow.',
    workflow:
      'We identify the use case, prepare or clean the data, choose the right AI approach, prototype the workflow, integrate it into an application and evaluate the output so the result is useful in real work.',
    deliverables: [
      'AI assistant and chatbot integrations',
      'Gemini API, Hugging Face and pretrained model experiments',
      'Data cleaning, preparation and feature engineering',
      'Document extraction, OCR concepts and classification flows',
      'Machine learning prototypes and model evaluation',
      'Dashboards, visualizations and decision-support reports',
    ],
    technologies: ['Python', 'TensorFlow', 'Hugging Face', 'Gemini API', 'Pandas', 'Scikit-learn', 'MongoDB'],
    relatedProjects: ['AI Chat Application', 'AI Image Generator', 'Wraqi Scan', 'Criov'],
  },
  {
    slug: 'freelance-development',
    icon: Rocket,
    title: 'Freelance Development',
    shortDescription:
      'Technical support from problem planning and product direction to development, delivery and iteration.',
    summary:
      'I support freelance clients through the full delivery path: understanding the problem, planning the product, building the solution and improving it after launch.',
    description:
      'This service is for clients who need a technical partner who can think with them, organize the idea and build steadily. It can include consulting, feature planning, prototype development, bug fixing, redesign, deployment support and long-term improvements.',
    applicationType: 'Freelance technical planning, development and delivery',
    problem:
      'Clients often need more than code. They need clear technical choices, realistic scope, product thinking and someone who can keep the work organized until it becomes usable.',
    workflow:
      'We clarify the need, choose priorities, create a simple plan, build in focused stages, review progress together and prepare the result for real users or business operations.',
    deliverables: [
      'Project planning and feature prioritization',
      'MVP development and prototype delivery',
      'Bug fixing, redesign and performance improvements',
      'Technical guidance for nontechnical founders',
      'Deployment, GitHub, domain and hosting support',
      'Ongoing maintenance and product iteration',
    ],
    technologies: ['React', 'JavaScript', 'GitHub', 'Vite', 'APIs', 'Databases', 'Deployment'],
    relatedProjects: ['Criov', 'CRM Aven', 'Restora One', 'Locami Property'],
  },
  {
    slug: 'multimedia-services',
    icon: Clapperboard,
    title: 'Multimedia Services',
    shortDescription:
      'Digital media support for brand visuals, project presentation, social content and technical product storytelling.',
    summary:
      'I help shape the visual and content side of digital products so projects can be presented clearly online, in portfolios, demos and social platforms.',
    description:
      'This service focuses on the multimedia pieces around a software product or personal brand: project images, presentation assets, demo videos, social visuals, basic editing, portfolio visuals and content that explains a product in a clean way.',
    applicationType: 'Multimedia, product presentation and digital content support',
    problem:
      'A good product can still look weak if the visuals, demo material and presentation are unclear. Multimedia support helps the work feel more professional and easier to understand.',
    workflow:
      'We define what needs to be presented, collect screenshots or assets, prepare visuals, organize demo content and create clean material that can be used on websites, social media or project pages.',
    deliverables: [
      'Project preview images and portfolio visuals',
      'Demo video organization and presentation support',
      'Social-media visuals for technical projects',
      'Brand and project asset cleanup',
      'Simple UI mockups and product explanation graphics',
      'Content structure for project pages and case studies',
    ],
    technologies: ['Figma', 'Canva', 'Video demos', 'Image editing', 'Brand assets', 'Content planning'],
    relatedProjects: ['Project detail pages', 'Portfolio visuals', 'YouTube demos', 'Fhamni Academy'],
  },
]

export const serviceIconMap = {
  'full-stack-development': Code2,
  'ai-data-science': Sparkles,
  'freelance-development': Wrench,
  'multimedia-services': ServerCog,
}

export function getServiceDetail(slug) {
  return services.find((service) => service.slug === slug)
}
