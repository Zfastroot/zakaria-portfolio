const knownProjects = [
  {
    title: 'Criov',
    category: 'Founder Project',
    description: 'AI-powered quiz platform built from product idea through implementation.',
    technologies: ['AI', 'Full-stack', 'Product'],
    href: '#/projects/criov',
  },
  {
    title: 'AI Chat Application',
    category: 'ALX Final Project',
    description: 'Real-time intelligent chat app with authentication, uploads and Gemini API.',
    technologies: ['MERN', 'Vite', 'Clerk'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'AI Image Generator',
    category: 'Academic Project',
    description: 'Desktop app that generates images from text prompts using Hugging Face models.',
    technologies: ['Python', 'Hugging Face', 'Tkinter'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'Mobile Chat Application',
    category: 'Graduation Project',
    description: 'Cross-platform real-time messaging application built as a computer science final project.',
    technologies: ['Flutter', 'WebSocket.io'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'CRM Aven',
    category: 'Business Platform',
    description: 'All-in-one CRM platform for projects, finances, clients and team operations.',
    technologies: ['CRM', 'Finance', 'Projects'],
    href: '#/projects/crm-aven',
  },
  {
    title: 'Fhamni Academi',
    category: 'School App',
    description: 'Education platform concept for courses, teachers and bac-level study programs.',
    technologies: ['Education', 'Courses', 'Teachers'],
    href: 'https://github.com/Zfastroot/',
  },
]

const archiveProjects = Array.from({ length: 27 }, (_, index) => {
  const number = index + 7

  return {
    title: `Project ${String(number).padStart(2, '0')}`,
    category: 'Archive Project',
    description:
      'Additional completed project from the broader portfolio archive. Details and repository links can be added here.',
    technologies: ['Development', 'Problem solving', 'Delivery'],
    href: 'https://github.com/Zfastroot/',
  }
})

export const projectArchive = [...knownProjects, ...archiveProjects]
