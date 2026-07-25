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
  {
    slug: 'fhamni-academi',
    title: 'Fhamni Academy',
    eyebrow: 'School App',
    summary:
      'Fhamni Academy is a private school management platform that connects students, teachers, parents, administrators and the school director through role-based accounts.',
    description:
      'The platform centralizes academic and administrative activity in one organized system. It handles student records, course materials, attendance, parent monitoring, announcements, school operations and director-level visibility, replacing scattered paper files, Excel sheets and messaging groups.',
    role: 'Product concept and full-stack platform planning',
    timeline: 'Private web platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Private web platform',
    problem:
      'Schools often manage students, attendance, courses and parent communication with paper, spreadsheets and messaging apps, which creates scattered information and repeated manual work.',
    workflow:
      'Teachers upload courses, record attendance and add observations. Students access materials and homework. Parents follow attendance and announcements. Administrators manage school records, and the director tracks activity through a central dashboard.',
    gallery: [],
    features: [
      'Student profiles, class assignments and academic records',
      'Course uploads, homework, exercises and learning documents',
      'Attendance tracking visible to parents and administration',
      'Parent monitoring for attendance, courses and teacher observations',
      'Director dashboard for school-wide activity',
      'Role-based access for students, teachers, parents and administrators',
    ],
    technologies: ['Web platform', 'School management', 'Role-based access', 'Dashboards'],
  },
  {
    slug: 'restora-one',
    title: 'Restora One',
    eyebrow: 'Restaurant Management',
    summary:
      'Restora One is a restaurant management system for orders, tables, menus, kitchen communication, payments, receipts and ingredient stock.',
    description:
      'The application connects waiters, kitchen employees, cashiers and restaurant managers through one private system. It replaces paper notes and verbal order handling with a direct workflow between the dining room, kitchen, cashier and management dashboard.',
    role: 'Desktop and tablet application concept',
    timeline: 'Restaurant operations platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Desktop application plus private tablet application',
    problem:
      'Small restaurants often rely on paper notes and verbal communication, causing forgotten orders, incorrect meals, payment mistakes and limited visibility over daily activity.',
    workflow:
      'The manager creates menus, tables and employee accounts. Waiters record orders from a tablet or computer. The kitchen receives orders immediately. The cashier handles totals, payments and receipts, while the manager follows sales and ingredient consumption.',
    gallery: [],
    features: [
      'Digital menu management for meals, categories, prices and availability',
      'Table status tracking for available, occupied, reserved and payment states',
      'Order management with special requests and kitchen routing',
      'Kitchen display organized by preparation time and priority',
      'Payment, discount, bill split and receipt handling',
      'Ingredient stock and restaurant sales reports',
    ],
    technologies: ['Desktop app', 'Tablet app', 'POS', 'Inventory', 'Reports'],
  },
  {
    slug: 'locami-property',
    title: 'Locami Property',
    eyebrow: 'Property Management',
    summary:
      'Locami Property is a rental-property management application for landlords and small property-management companies.',
    description:
      'The application centralizes apartments, tenants, rental contracts, payments, expenses and property documents. It gives landlords a clearer view of rent collection, contract deadlines, maintenance costs and property performance.',
    role: 'Desktop application concept',
    timeline: 'Rental management platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Desktop application',
    problem:
      'Small landlords often manage rent, contracts and tenant documents with notebooks, paper files and spreadsheets, making payments and deadlines hard to follow.',
    workflow:
      'The landlord registers properties and tenants, connects rental contracts to them, records monthly rent and expenses, then uses automatic reminders and financial reports to follow the business.',
    gallery: [],
    features: [
      'Property records for buildings, apartments, offices and garages',
      'Tenant identity, contact, document and rental history management',
      'Contract storage with dates, rent, deposits and renewal conditions',
      'Rent tracking for paid, partially paid and unpaid payments',
      'Reminders for unpaid rent and contract expiration',
      'Expense tracking and financial reports by property',
    ],
    technologies: ['Desktop app', 'Rent tracking', 'Contracts', 'Reminders', 'Reports'],
  },
  {
    slug: 'auto-ecole-connect',
    title: 'Auto-Ecole Connect',
    eyebrow: 'Driving School Platform',
    summary:
      'Auto-Ecole Connect is a private management platform for driving schools, covering registrations, lessons, schedules, payments, exams and vehicles.',
    description:
      'The platform gives the administration, instructors, students and director separate workspaces. It brings student onboarding, learning content, practical lesson planning, payments and exam preparation into one connected system.',
    role: 'Private web platform concept',
    timeline: 'Driving school management',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Private web platform',
    problem:
      'Driving schools may organize lessons, payments and documents through notebooks and messaging apps, creating schedule conflicts, missing files and poor communication.',
    workflow:
      'Administration registers students and documents. Students access content, tests, schedules and payment status. Instructors manage lessons and attendance, while the director follows school performance from a dashboard.',
    gallery: [],
    features: [
      'Student registration with license category and documents',
      'Theoretical and practical lesson scheduling',
      'Instructor, vehicle and student assignment',
      'Educational content, mock exams and learning documents',
      'Payment tracking and remaining balance management',
      'Director dashboard for lessons, payments, exams and vehicles',
    ],
    technologies: ['Web platform', 'Scheduling', 'Payments', 'Dashboards', 'Education'],
  },
  {
    slug: 'fitsphere-club',
    title: 'FitSphere Club',
    eyebrow: 'Fitness Club App',
    summary:
      'FitSphere Club is a gym and fitness-club management solution connecting members, coaches, reception employees and managers.',
    description:
      'The product combines a member mobile experience with a private web dashboard. It manages memberships, QR access, class reservations, coach schedules, payments, training programs and manager reporting.',
    role: 'Mobile app and dashboard concept',
    timeline: 'Fitness management platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Mobile application plus private web dashboard',
    problem:
      'Gyms often manage memberships and reservations through paper files or disconnected apps, causing missed renewals, unauthorized entry and schedule confusion.',
    workflow:
      'Reception registers members and plans. Members receive a mobile account and QR code, reserve classes and view membership status. Coaches manage programs, and managers monitor subscriptions, payments and reservations.',
    gallery: [],
    features: [
      'Membership plans with prices, durations and access conditions',
      'Member accounts for payments, schedules and training information',
      'QR-code access for gym entry',
      'Coach scheduling and class reservations',
      'Personalized training programs',
      'Manager dashboard for memberships, payments and attendance',
    ],
    technologies: ['Mobile app', 'Web dashboard', 'QR access', 'Scheduling', 'Payments'],
  },
  {
    slug: 'eventora-planner',
    title: 'Eventora Planner',
    eyebrow: 'Event Management',
    summary:
      'Eventora Planner is an event-management solution for wedding planners, event agencies and independent organizers.',
    description:
      'The system centralizes customers, guests, suppliers, budgets, schedules, services and payments. It supports planning before the event and quick mobile access during the event day.',
    role: 'Desktop and mobile companion app concept',
    timeline: 'Event operations platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Desktop application plus mobile companion app',
    problem:
      'Event organizers often spread information across notebooks, spreadsheets, messages and documents, which can create forgotten payments, incomplete guest lists and budget overruns.',
    workflow:
      'The organizer creates an event, adds customer requirements, suppliers, services, guests and payments, compares actual costs with the budget, prepares seating and uses the mobile app on event day.',
    gallery: [],
    features: [
      'Customer and event management with dates, locations and services',
      'Budget division by venue, catering, decoration and other services',
      'Supplier records, quotations, contracts and payments',
      'Guest lists, invitations and attendance confirmations',
      'Seating organization and task checklists',
      'Event-day mobile access to schedules and contacts',
    ],
    technologies: ['Desktop app', 'Mobile app', 'Budgets', 'Guest management', 'Payments'],
  },
  {
    slug: 'jurisdesk',
    title: 'JurisDesk',
    eyebrow: 'Legal Office App',
    summary:
      'JurisDesk is a secure case and document management application for lawyers and small legal offices.',
    description:
      'The application organizes clients, legal matters, documents, appointments, deadlines, expenses and payments. It is designed around confidentiality, searchability and reliable reminders for important legal dates.',
    role: 'Secure desktop application concept',
    timeline: 'Legal office platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Secure desktop application',
    problem:
      'Legal offices can accumulate many documents and deadlines, and poor organization can lead to missing files, forgotten appointments, late submissions and payment confusion.',
    workflow:
      'The office creates client profiles and legal cases, attaches documents, appointments, expenses and deadlines, receives reminders, and allows authorized employees to search and update information by permission.',
    gallery: [],
    features: [
      'Private client profiles and communication history',
      'Case management with references, categories and dates',
      'Document archive for contracts, evidence and court files',
      'Deadline reminders for hearings, submissions and payments',
      'Appointment calendar for consultations and court sessions',
      'Access protection with permissions and encrypted local storage',
    ],
    technologies: ['Secure desktop', 'Documents', 'Reminders', 'Permissions', 'Local storage'],
  },
  {
    slug: 'kidnest-nursery',
    title: 'KidNest Nursery',
    eyebrow: 'Nursery Platform',
    summary:
      'KidNest Nursery is a private management platform for nurseries and childcare centres with a parent mobile app.',
    description:
      'The platform connects parents, caregivers, administration employees and the nursery director. It replaces paper notes and messaging groups with private child updates, attendance, payments, announcements and director oversight.',
    role: 'Private web platform and parent app concept',
    timeline: 'Childcare operations platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Private web platform plus parent mobile app',
    problem:
      'Nurseries often communicate through notebooks, paper notes and messaging groups, creating privacy issues, lost information and unclear attendance or payment records.',
    workflow:
      'Administration registers children and parents. Attendance is recorded at arrival and departure. Caregivers update meals, sleep, activities and observations, while parents receive private updates and directors follow operations.',
    gallery: [],
    features: [
      'Child registration with emergency contacts and documents',
      'Arrival, departure and authorized pickup tracking',
      'Private parent communication and announcements',
      'Daily updates for meals, naps, activities and mood',
      'Payment management for monthly and transport fees',
      'Director dashboard for attendance, payments and communication',
    ],
    technologies: ['Web platform', 'Parent app', 'Attendance', 'Payments', 'Dashboards'],
  },
  {
    slug: 'salonease',
    title: 'SalonEase',
    eyebrow: 'Salon Management',
    summary:
      'SalonEase is a beauty-salon and barbershop management solution for appointments, services, employees, products and loyalty programs.',
    description:
      'The product combines a desktop application with a customer mobile app. It helps salons schedule appointments, manage services and employees, track product stock, record payments and build loyalty with returning customers.',
    role: 'Desktop and customer mobile app concept',
    timeline: 'Salon operations platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Desktop application plus customer mobile app',
    problem:
      'Salons often manage appointments through phone calls, notebooks and social media messages, causing double bookings, forgotten appointments and unclear employee schedules.',
    workflow:
      'The salon registers services, employees and schedules. Reception creates appointments, customers request appointments through the app, the system checks availability, and payments update customer history and loyalty points.',
    gallery: [],
    features: [
      'Appointment creation, cancellation and rescheduling',
      'Service catalog with duration and prices',
      'Employee scheduling by skills and availability',
      'Customer profiles with history and preferences',
      'Product stock for cosmetics and salon products',
      'Payment, receipt, loyalty and reminder workflows',
    ],
    technologies: ['Desktop app', 'Mobile app', 'Appointments', 'Stock', 'Loyalty'],
  },
  {
    slug: 'stockpilot',
    title: 'StockPilot',
    eyebrow: 'Stock Management',
    summary:
      'StockPilot is an offline stock-management application for small shops, warehouses and workshops.',
    description:
      'The application helps businesses manage products, raw materials, purchases, sales and stock movements without relying on paper records or complicated spreadsheets. It focuses on clear quantities, accurate movement tracking and useful owner reports.',
    role: 'Offline desktop application concept',
    timeline: 'Inventory management platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Offline desktop application',
    problem:
      'Small businesses lose money when they do not know what is available in stock. Manual records can create quantity errors, missed purchases, missing products and incorrect profit calculations.',
    workflow:
      'The administrator registers or imports products. Employees scan products when they arrive or leave. Sales update quantities automatically, generate receipts and feed reports for sales, expenses, stock value and reorder needs.',
    gallery: [],
    features: [
      'Product records with categories, references, suppliers and prices',
      'Barcode scanning and QR-code generation',
      'Stock entry and exit for purchases, sales, damage and transfers',
      'Low-stock alerts based on minimum quantity',
      'Sales, expense, profit and stock-value reports',
      'Supplier records with order history and unpaid amounts',
    ],
    technologies: ['Offline desktop', 'Inventory', 'Barcode', 'QR codes', 'Reports'],
  },
  {
    slug: 'wraqi-scan',
    title: 'Wraqi Scan',
    eyebrow: 'Document Scanning',
    summary:
      'Wraqi Scan is a mobile document-scanning application that converts paper documents into structured digital information.',
    description:
      'The app is designed for companies that regularly enter information from invoices, forms, identity documents, delivery notes or administrative papers. It scans documents, extracts text, fills organized fields, classifies files and keeps them searchable.',
    role: 'Mobile scanning application concept',
    timeline: 'Document automation platform',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Mobile document-scanning application',
    problem:
      'Manual document entry is slow and error-prone, especially when teams need to repeatedly type names, dates, amounts, references and addresses from paper documents.',
    workflow:
      'The user scans a paper document with the phone camera. The app extracts useful text, transfers it into fields, classifies the document, creates a clear file name and stores it in a searchable archive.',
    gallery: [],
    features: [
      'Clear document scanning with the phone camera',
      'Automatic text extraction for names, dates, numbers and amounts',
      'Automatic form filling into structured fields',
      'Document classification by type, department, project or date',
      'Automatic file naming from document content',
      'Searchable digital document archive',
    ],
    technologies: ['Mobile app', 'OCR', 'Document archive', 'Classification', 'Automation'],
  },
]

export function getProjectDetail(slug) {
  return projectDetails.find((project) => project.slug === slug)
}
