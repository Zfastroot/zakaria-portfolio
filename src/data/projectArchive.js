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
    category: 'PFE Project',
    description: 'Real-time intelligent chat app built at Holberton School in partnership with ALX.',
    technologies: ['MERN', 'Vite', 'Clerk'],
    href: '#/projects/ai-chat-application',
  },
  {
    title: 'AI Image Generator',
    category: 'Academic Project',
    description: 'Desktop app that generates images from text prompts using Hugging Face models.',
    technologies: ['Python', 'Hugging Face', 'Tkinter'],
    href: '#/projects/ai-image-generator',
  },
  {
    title: 'GoChat Mobile Application',
    category: 'Graduation Project',
    description: 'Cross-platform real-time messaging application built as a computer science final project.',
    technologies: ['Flutter', 'WebSocket.io'],
    href: '#/projects/gochat-mobile-application',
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
    href: '#/projects/fhamni-academi',
  },
]

const submittedProjects = [
  {
    title: 'Restora One',
    category: 'Restaurant Management',
    description:
      'Restaurant system for orders, tables, menus, kitchen communication, payments, receipts and ingredient stock.',
    technologies: ['Desktop app', 'Tablet app', 'POS'],
    href: '#/projects/restora-one',
  },
  {
    title: 'Locami Property',
    category: 'Property Management',
    description:
      'Rental-property management app for apartments, tenants, contracts, rent payments, expenses and documents.',
    technologies: ['Desktop app', 'Rent tracking', 'Reports'],
    href: '#/projects/locami-property',
  },
  {
    title: 'Auto-Ecole Connect',
    category: 'Driving School Platform',
    description:
      'Private driving-school platform for registrations, lessons, instructors, schedules, payments, exams and vehicles.',
    technologies: ['Web platform', 'Scheduling', 'Payments'],
    href: '#/projects/auto-ecole-connect',
  },
  {
    title: 'FitSphere Club',
    category: 'Fitness Club App',
    description:
      'Gym management solution for memberships, member accounts, QR access, coach scheduling and class reservations.',
    technologies: ['Mobile app', 'Dashboard', 'QR access'],
    href: '#/projects/fitsphere-club',
  },
  {
    title: 'Eventora Planner',
    category: 'Event Management',
    description:
      'Event planner for customers, guests, suppliers, budgets, schedules, services, payments and event-day access.',
    technologies: ['Desktop app', 'Mobile app', 'Budgets'],
    href: '#/projects/eventora-planner',
  },
  {
    title: 'JurisDesk',
    category: 'Legal Office App',
    description:
      'Secure case and document management application for lawyers, clients, legal matters, deadlines and payments.',
    technologies: ['Secure desktop', 'Documents', 'Reminders'],
    href: '#/projects/jurisdesk',
  },
  {
    title: 'KidNest Nursery',
    category: 'Nursery Platform',
    description:
      'Private nursery platform connecting parents, caregivers, administration and directors around childcare operations.',
    technologies: ['Web platform', 'Parent app', 'Attendance'],
    href: '#/projects/kidnest-nursery',
  },
  {
    title: 'SalonEase',
    category: 'Salon Management',
    description:
      'Beauty-salon and barbershop solution for appointments, employees, services, product stock and loyalty programs.',
    technologies: ['Desktop app', 'Mobile app', 'Appointments'],
    href: '#/projects/salonease',
  },
  {
    title: 'StockPilot',
    category: 'Stock Management',
    description:
      'Offline inventory application for products, purchases, sales, stock movements, low-stock alerts and reports.',
    technologies: ['Offline desktop', 'Inventory', 'Barcode'],
    href: '#/projects/stockpilot',
  },
  {
    title: 'Wraqi Scan',
    category: 'Document Scanning',
    description:
      'Mobile document-scanning app that extracts text, fills structured fields, classifies documents and creates searchable archives.',
    technologies: ['Mobile app', 'OCR', 'Document archive'],
    href: '#/projects/wraqi-scan',
  },
]

const additionalProjects = [
  {
    title: 'Chrona HR',
    category: 'Human Resources',
    description:
      'Attendance and working-hours system for employee schedules, overtime, absences and monthly HR reports.',
    technologies: ['Desktop app', 'Attendance', 'Reports'],
    href: '#/projects/chrona-hr',
  },
  {
    title: 'Medora Clinic',
    category: 'Clinic Management',
    description:
      'Clinic administration app for appointments, patient files, waiting queues, consultations and payments.',
    technologies: ['Desktop app', 'Patients', 'Appointments'],
    href: '#/projects/medora-clinic',
  },
  {
    title: 'Rentora Cars',
    category: 'Car Rental',
    description:
      'Vehicle-rental platform for cars, customers, reservations, contracts, deposits and condition reports.',
    technologies: ['Desktop app', 'Mobile app', 'Contracts'],
    href: '#/projects/rentora-cars',
  },
  {
    title: 'Hotelia Manager',
    category: 'Hotel Platform',
    description:
      'Hotel and guesthouse platform for rooms, reservations, guests, check-in, housekeeping and payments.',
    technologies: ['Web platform', 'Reservations', 'Dashboard'],
    href: '#/projects/hotelia-manager',
  },
  {
    title: 'PharmaCare Stock',
    category: 'Pharmacy Stock',
    description:
      'Pharmacy inventory app for medicines, sales, suppliers, expiration dates, stock alerts and reports.',
    technologies: ['Offline desktop', 'Barcode', 'Expiration alerts'],
    href: '#/projects/pharmacare-stock',
  },
  {
    title: 'Dentiva Office',
    category: 'Dental Clinic',
    description:
      'Dental-clinic app for patients, appointments, treatment plans, dental records, documents and payments.',
    technologies: ['Desktop app', 'Dental records', 'Reminders'],
    href: '#/projects/dentiva-office',
  },
  {
    title: 'ParcelFlow',
    category: 'Delivery Platform',
    description:
      'Parcel and local-delivery solution for orders, drivers, delivery status, proof of delivery and cash collection.',
    technologies: ['Driver app', 'Dashboard', 'Tracking'],
    href: '#/projects/parcelflow',
  },
  {
    title: 'Cleanora Services',
    category: 'Cleaning Services',
    description:
      'Cleaning-company system for customers, appointments, employee assignments, checklists, photos and payments.',
    technologies: ['Mobile app', 'Dashboard', 'Checklists'],
    href: '#/projects/cleanora-services',
  },
  {
    title: 'VetCare Plus',
    category: 'Veterinary Clinic',
    description:
      'Veterinary app for animal profiles, owners, appointments, vaccinations, treatments, documents and payments.',
    technologies: ['Desktop app', 'Medical history', 'Reminders'],
    href: '#/projects/vetcare-plus',
  },
  {
    title: 'FormaCenter',
    category: 'Training Center',
    description:
      'Training-center platform for students, instructors, courses, groups, attendance, payments and certificates.',
    technologies: ['Web platform', 'Education', 'Certificates'],
    href: '#/projects/formacenter',
  },
  {
    title: 'CareHome Connect',
    category: 'Home Care',
    description:
      'Home-care coordination platform for beneficiaries, caregivers, family updates, visits and agency dashboards.',
    technologies: ['Caregiver app', 'Family dashboard', 'Scheduling'],
    href: '#/projects/carehome-connect',
  },
  {
    title: 'MarketPOS',
    category: 'Point of Sale',
    description:
      'Offline point-of-sale app for retail checkout, products, receipts, customer credit, cash register and reports.',
    technologies: ['Offline desktop', 'POS', 'Inventory'],
    href: '#/projects/marketpos',
  },
  {
    title: 'TravelDesk Pro',
    category: 'Travel Agency',
    description:
      'Travel-agency solution for customers, packages, reservations, documents, suppliers, payments and travel files.',
    technologies: ['Desktop app', 'Reservations', 'Documents'],
    href: '#/projects/traveldesk-pro',
  },
  {
    title: 'AssociaLink',
    category: 'Nonprofit Platform',
    description:
      'Association platform for members, donations, volunteers, beneficiaries, activities, expenses and transparency reports.',
    technologies: ['Web platform', 'Donations', 'Reports'],
    href: '#/projects/associalink',
  },
  {
    title: 'InsuraDesk',
    category: 'Insurance Agency',
    description:
      'Insurance-agency app for customers, policies, renewals, claims, payments, documents and agency reports.',
    technologies: ['Desktop app', 'Policies', 'Renewals'],
    href: '#/projects/insuradesk',
  },
  {
    title: 'QueueMate',
    category: 'Queue Management',
    description:
      'Digital queue solution for tickets, service categories, display screens, employee calling and waiting-time reports.',
    technologies: ['Tablet app', 'Display screen', 'Analytics'],
    href: '#/projects/queuemate',
  },
  {
    title: 'CashControl Lite',
    category: 'Financial Management',
    description:
      'Simple cash and expense app for income, expenses, cashbox, bank accounts, receipts, reports and budget alerts.',
    technologies: ['Desktop app', 'Finance', 'Reports'],
    href: '#/projects/cashcontrol-lite',
  },
]

export const projectArchive = [...knownProjects, ...submittedProjects, ...additionalProjects]
