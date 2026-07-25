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

const submittedProjects = [
  {
    title: 'Restora One',
    category: 'Restaurant Management',
    description:
      'Restaurant system for orders, tables, menus, kitchen communication, payments, receipts and ingredient stock.',
    technologies: ['Desktop app', 'Tablet app', 'POS'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'Locami Property',
    category: 'Property Management',
    description:
      'Rental-property management app for apartments, tenants, contracts, rent payments, expenses and documents.',
    technologies: ['Desktop app', 'Rent tracking', 'Reports'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'Auto-Ecole Connect',
    category: 'Driving School Platform',
    description:
      'Private driving-school platform for registrations, lessons, instructors, schedules, payments, exams and vehicles.',
    technologies: ['Web platform', 'Scheduling', 'Payments'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'FitSphere Club',
    category: 'Fitness Club App',
    description:
      'Gym management solution for memberships, member accounts, QR access, coach scheduling and class reservations.',
    technologies: ['Mobile app', 'Dashboard', 'QR access'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'Eventora Planner',
    category: 'Event Management',
    description:
      'Event planner for customers, guests, suppliers, budgets, schedules, services, payments and event-day access.',
    technologies: ['Desktop app', 'Mobile app', 'Budgets'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'JurisDesk',
    category: 'Legal Office App',
    description:
      'Secure case and document management application for lawyers, clients, legal matters, deadlines and payments.',
    technologies: ['Secure desktop', 'Documents', 'Reminders'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'KidNest Nursery',
    category: 'Nursery Platform',
    description:
      'Private nursery platform connecting parents, caregivers, administration and directors around childcare operations.',
    technologies: ['Web platform', 'Parent app', 'Attendance'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'SalonEase',
    category: 'Salon Management',
    description:
      'Beauty-salon and barbershop solution for appointments, employees, services, product stock and loyalty programs.',
    technologies: ['Desktop app', 'Mobile app', 'Appointments'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'StockPilot',
    category: 'Stock Management',
    description:
      'Offline inventory application for products, purchases, sales, stock movements, low-stock alerts and reports.',
    technologies: ['Offline desktop', 'Inventory', 'Barcode'],
    href: 'https://github.com/Zfastroot/',
  },
  {
    title: 'Wraqi Scan',
    category: 'Document Scanning',
    description:
      'Mobile document-scanning app that extracts text, fills structured fields, classifies documents and creates searchable archives.',
    technologies: ['Mobile app', 'OCR', 'Document archive'],
    href: 'https://github.com/Zfastroot/',
  },
]

const remainingPlaceholders = Array.from({ length: 17 }, (_, index) => {
  const number = index + 17

  return {
    title: `Project ${String(number).padStart(2, '0')}`,
    category: 'Archive Project',
    description:
      'Additional completed project from the broader portfolio archive. Details and repository links can be added here.',
    technologies: ['Development', 'Problem solving', 'Delivery'],
    href: 'https://github.com/Zfastroot/',
  }
})

export const projectArchive = [...knownProjects, ...submittedProjects, ...remainingPlaceholders]
