import { assetPath } from '../utils/assetPath.js'

const createConceptProject = ({
  slug,
  title,
  eyebrow,
  summary,
  description,
  applicationType,
  problem,
  workflow,
  features,
  technologies,
}) => ({
  slug,
  title,
  eyebrow,
  summary,
  description,
  role: `${applicationType} concept and product planning`,
  timeline: applicationType,
  externalUrl: 'https://github.com/Zfastroot/',
  applicationType,
  problem,
  workflow,
  gallery: [],
  features,
  technologies,
})

const additionalProjectDetails = [
  createConceptProject({
    slug: 'chrona-hr',
    title: 'Chrona HR',
    eyebrow: 'Human Resources',
    summary:
      'Chrona HR is an attendance and working-hours management system for small and medium-sized companies.',
    description:
      'The application centralizes employee attendance, work schedules, leave, lateness, overtime and monthly HR reporting. It helps human-resources teams prepare reliable salary-related calculations without depending on manual spreadsheet work.',
    applicationType: 'Desktop human-resources application',
    problem:
      'Attendance devices often only record entry and exit times, leaving HR teams to calculate working hours, overtime, lateness and absences manually.',
    workflow:
      'Attendance data is imported from a device, badge system, QR scanner or Excel file. The app compares records with each employee schedule, calculates hours and exceptions, then produces monthly reports.',
    features: [
      'Attendance import from fingerprint devices, badges, QR scanners or Excel',
      'Automatic normal hours, break, missing-hour and overtime calculation',
      'Paid leave, medical leave, unjustified absence and holiday records',
      'Lateness and early-departure monitoring',
      'Employee profiles with department, schedule and contract details',
      'Monthly HR reports for salary preparation',
    ],
    technologies: ['Desktop app', 'Attendance', 'Working hours', 'HR reports', 'Excel import'],
  }),
  createConceptProject({
    slug: 'medora-clinic',
    title: 'Medora Clinic',
    eyebrow: 'Clinic Management',
    summary:
      'Medora Clinic is a desktop clinic-management application for appointments, patient files, waiting queues, consultations and payments.',
    description:
      'The application helps receptionists and healthcare professionals organize daily clinic administration from one system. It improves appointment tracking, waiting-room visibility, consultation history and payment follow-up.',
    applicationType: 'Desktop clinic-management application',
    problem:
      'Small clinics may rely on notebooks, phone calls and separated patient files, causing lost appointments, long waits, incomplete records and payment confusion.',
    workflow:
      'Reception creates patient profiles and appointments. Arriving patients enter a digital queue. The healthcare professional updates the consultation file, and reception records payment or schedules follow-up.',
    features: [
      'Patient registration with contact and administrative information',
      'Appointment scheduling, updates and cancellation',
      'Waiting queue for arrived, waiting and received patients',
      'Consultation history with observations and documents',
      'Payment, unpaid amount and receipt tracking',
      'Daily clinic dashboard for appointments and revenue',
    ],
    technologies: ['Desktop app', 'Patient records', 'Appointments', 'Queue', 'Payments'],
  }),
  createConceptProject({
    slug: 'rentora-cars',
    title: 'Rentora Cars',
    eyebrow: 'Car Rental',
    summary:
      'Rentora Cars is a vehicle-rental management system for agencies that manage vehicles, customers, reservations and contracts.',
    description:
      'The platform centralizes vehicle availability, customer documents, rental contracts, payments, deposits and condition reports. It helps agencies avoid double reservations and document-related disputes.',
    applicationType: 'Desktop application plus customer mobile app',
    problem:
      'Rental agencies using paper contracts and spreadsheets can face double reservations, missing documents, payment mistakes and disputes about vehicle damage.',
    workflow:
      'The agency registers vehicles and prices, checks availability for a request, creates the reservation, stores customer documents, generates the contract, records vehicle condition and closes the rental on return.',
    features: [
      'Vehicle records with model, mileage, category, insurance and availability',
      'Customer identity, driving-license documents and rental history',
      'Reservation management that prevents vehicle conflicts',
      'Rental contract generation with dates, price, deposit and limits',
      'Before-and-after vehicle inspection with photos',
      'Payment, deposit, refund and late-fee tracking',
    ],
    technologies: ['Desktop app', 'Mobile app', 'Reservations', 'Contracts', 'Inspection'],
  }),
  createConceptProject({
    slug: 'hotelia-manager',
    title: 'Hotelia Manager',
    eyebrow: 'Hotel Platform',
    summary:
      'Hotelia Manager is a private platform for hotels and guesthouses to manage rooms, reservations, guests, payments and housekeeping.',
    description:
      'The platform connects reception, housekeeping, accounting and management through separate accounts. It gives small hospitality businesses a central system for room availability, guest stays and daily revenue.',
    applicationType: 'Private web platform',
    problem:
      'Small hotels that manage reservations through notebooks, phone calls and different booking channels risk double bookings, unclear availability, delayed cleaning and payment mistakes.',
    workflow:
      'Reception registers room data and prices, blocks rooms for reservations, records guest identity and payment at check-in, marks rooms for cleaning at check-out and lets managers follow occupancy and revenue.',
    features: [
      'Room management with category, capacity, price and equipment',
      'Reservation creation, modification, cancellation and confirmation',
      'Guest registration with identity documents and previous stays',
      'Check-in and check-out workflows',
      'Housekeeping notifications for cleaning and inspection',
      'Hotel dashboard for occupancy, arrivals, departures and revenue',
    ],
    technologies: ['Web platform', 'Reservations', 'Housekeeping', 'Payments', 'Dashboard'],
  }),
  createConceptProject({
    slug: 'pharmacare-stock',
    title: 'PharmaCare Stock',
    eyebrow: 'Pharmacy Stock',
    summary:
      'PharmaCare Stock is an offline pharmacy-management application for medicines, sales, suppliers, expiration dates and stock quantities.',
    description:
      'The application helps pharmacy employees find products quickly and maintain accurate inventory. It is built around medicine batches, expiration alerts, barcode scanning, supplier follow-up and stock reports.',
    applicationType: 'Offline desktop application',
    problem:
      'Pharmacies manage many products with different quantities and expiration dates, and manual management can cause expired products, unavailable medicines and stock errors.',
    workflow:
      'Medicines are registered or imported. Supplier deliveries are scanned with quantities and expiration dates. During sales, products are scanned, stock updates automatically and alerts warn about low stock or approaching expiration.',
    features: [
      'Medicine records with category, supplier, prices and quantity',
      'Barcode scanning for reception and sales',
      'Batch and expiration-date monitoring',
      'Sales totals, payments and stock updates',
      'Low-stock alerts for supplier ordering',
      'Supplier records, invoices and sales reports',
    ],
    technologies: ['Offline desktop', 'Barcode', 'Inventory', 'Expiration alerts', 'Reports'],
  }),
  createConceptProject({
    slug: 'dentiva-office',
    title: 'Dentiva Office',
    eyebrow: 'Dental Clinic',
    summary:
      'Dentiva Office is a dental-clinic application for patients, appointments, treatment plans, dental records and follow-up visits.',
    description:
      'The application centralizes administrative and treatment information for dentists and small dental clinics. It supports long treatment processes by connecting records, images, appointments, payments and reminders to the same patient profile.',
    applicationType: 'Desktop dental-clinic application',
    problem:
      'Dental clinics that store appointments, treatment plans, images and payments in separate files struggle to review full patient history and follow long treatments.',
    workflow:
      'Reception registers the patient and appointment. The dentist opens the dental record, adds observations, creates a treatment plan, attaches documents and schedules follow-up reminders.',
    features: [
      'Patient profiles with medical notes, allergies and documents',
      'Appointment calendar for consultations and emergency visits',
      'Dental record for each tooth and planned procedures',
      'Treatment plans with procedures, prices and payment stages',
      'Prescriptions, X-rays, photos and document storage',
      'Payment tracking and follow-up reminders',
    ],
    technologies: ['Desktop app', 'Dental records', 'Appointments', 'Documents', 'Reminders'],
  }),
  createConceptProject({
    slug: 'parcelflow',
    title: 'ParcelFlow',
    eyebrow: 'Delivery Platform',
    summary:
      'ParcelFlow is a parcel and local-delivery management solution for small delivery companies and online sellers.',
    description:
      'The solution organizes delivery orders, customers, drivers, delivery addresses, payment collection and proof of delivery. It gives the office a clear view of each parcel from collection to delivery or return.',
    applicationType: 'Driver mobile app plus private web dashboard',
    problem:
      'Small delivery teams that use calls, handwritten lists and messaging groups can lose orders, miss payments and struggle to prove delivery responsibility.',
    workflow:
      'The company creates or imports orders, assigns them to drivers by area or route, drivers update statuses in the mobile app, capture proof of delivery and the dashboard calculates collected cash.',
    features: [
      'Delivery orders with customer, address, parcel and payment details',
      'Driver assignment by availability, area or route',
      'Status tracking from assigned to delivered, rejected or returned',
      'Proof of delivery through signature, photo or confirmation code',
      'Cash collection and driver amount tracking',
      'Delivery reports for successful, failed and returned parcels',
    ],
    technologies: ['Driver app', 'Web dashboard', 'Tracking', 'Proof of delivery', 'Reports'],
  }),
  createConceptProject({
    slug: 'cleanora-services',
    title: 'Cleanora Services',
    eyebrow: 'Cleaning Services',
    summary:
      'Cleanora Services is a cleaning-company management system for appointments, teams, checklists, supplies and payments.',
    description:
      'The system helps companies that provide cleaning for homes, offices, hotels and commercial properties. It structures service requests, assigns employees, tracks completion and gives the office a completed report for every visit.',
    applicationType: 'Mobile application plus private management dashboard',
    problem:
      'Cleaning companies that coordinate by phone and messaging apps can miss appointments, leave responsibilities unclear and receive customer complaints about incomplete work.',
    workflow:
      'The office registers the customer, schedules the service and assigns a cleaner. The employee receives instructions and a checklist, uploads confirmation photos, and the office records payment after completion.',
    features: [
      'Customer records with addresses and service preferences',
      'One-time and recurring cleaning appointments',
      'Employee assignment by availability, location and service type',
      'Digital cleaning checklists for each location',
      'Before-and-after photo confirmation',
      'Supply usage and payment management',
    ],
    technologies: ['Mobile app', 'Dashboard', 'Scheduling', 'Checklists', 'Photos'],
  }),
  createConceptProject({
    slug: 'vetcare-plus',
    title: 'VetCare Plus',
    eyebrow: 'Veterinary Clinic',
    summary:
      'VetCare Plus is a veterinary management application for animals, owners, appointments, vaccinations, treatments and payments.',
    description:
      'The app gives veterinary clinics a complete medical and administrative record for every animal. It connects owner data, animal profiles, consultations, vaccinations, documents, reminders and payments.',
    applicationType: 'Desktop veterinary-clinic application',
    problem:
      'Veterinary clinics using paper files can struggle to search animal records, remember vaccinations and connect animals with their owners.',
    workflow:
      'Reception creates owner and animal profiles. The veterinarian records diagnoses, treatments and prescriptions. Vaccinations and visits are scheduled, reminders are sent and payments stay connected to the animal file.',
    features: [
      'Animal profiles with species, breed, age, weight and identification',
      'Owner management connected to multiple animals',
      'Appointment scheduling for consultations and vaccinations',
      'Medical history with diagnoses, treatments and allergies',
      'Vaccination reminders and document storage',
      'Payment management for consultations and treatments',
    ],
    technologies: ['Desktop app', 'Medical history', 'Appointments', 'Vaccinations', 'Payments'],
  }),
  createConceptProject({
    slug: 'formacenter',
    title: 'FormaCenter',
    eyebrow: 'Training Center',
    summary:
      'FormaCenter is a private platform for language centres, professional-training schools and private educational institutes.',
    description:
      'The platform connects students, instructors, administration employees and the centre director. It centralizes courses, groups, schedules, attendance, educational materials, payments and certificates.',
    applicationType: 'Private web platform',
    problem:
      'Training centres that use separate spreadsheets and messaging groups can face schedule conflicts, missing attendance records and confusion about unpaid fees.',
    workflow:
      'Administration creates programs, groups, schedules and instructor accounts. Students are assigned to groups, instructors record attendance and upload materials, and the director tracks enrolment, attendance and payments.',
    features: [
      'Student registration with program, level and documents',
      'Course, group, classroom and schedule management',
      'Instructor assignment to groups and teaching schedules',
      'Attendance tracking for every session',
      'Educational material uploads and student access',
      'Payment tracking, certificates and director dashboard',
    ],
    technologies: ['Web platform', 'Education', 'Attendance', 'Payments', 'Certificates'],
  }),
  createConceptProject({
    slug: 'carehome-connect',
    title: 'CareHome Connect',
    eyebrow: 'Home Care',
    summary:
      'CareHome Connect is a home-care coordination platform for agencies assisting elderly people or individuals needing daily support.',
    description:
      'The platform connects caregivers, coordinators, families and agency managers. It structures beneficiary information, caregiver scheduling, visit confirmation, care checklists, family updates and incident reporting.',
    applicationType: 'Caregiver mobile app plus private family dashboard',
    problem:
      'Home-care agencies coordinating through calls and messaging apps can struggle to confirm visits, communicate with families and maintain clear service history.',
    workflow:
      'The agency creates a beneficiary profile and required services. Caregivers are assigned to visits, confirm arrival, complete checklists, add observations and share authorized updates with families and managers.',
    features: [
      'Beneficiary profiles with emergency contacts and care instructions',
      'Caregiver scheduling by availability, location and service',
      'Visit arrival and departure confirmation',
      'Daily care checklist for meals, mobility, hygiene and support',
      'Family updates with completed visits and observations',
      'Incident reporting and agency dashboard',
    ],
    technologies: ['Caregiver app', 'Family dashboard', 'Scheduling', 'Checklists', 'Reports'],
  }),
  createConceptProject({
    slug: 'marketpos',
    title: 'MarketPOS',
    eyebrow: 'Point of Sale',
    summary:
      'MarketPOS is an offline sales and inventory application for grocery stores, minimarkets and small retail businesses.',
    description:
      'The app connects checkout directly with products, stock and financial records. It supports product scanning, receipts, customer credit, cash register control and daily sales reporting.',
    applicationType: 'Offline desktop point-of-sale application',
    problem:
      'Small shops that calculate sales manually and update stock occasionally can face incorrect prices, missing products, cash differences and unclear profit calculations.',
    workflow:
      'Products are registered or imported. The seller scans products during checkout, the system calculates totals, records payment, prints receipts, updates stock and produces end-of-day cash reports.',
    features: [
      'Product catalog with barcode, category, price, quantity and supplier',
      'Fast checkout with scanning, discounts and payment processing',
      'Receipt printing or saving',
      'Automatic stock update after each sale',
      'Customer credit and unpaid balance tracking',
      'Cash register and daily sales reports',
    ],
    technologies: ['Offline desktop', 'POS', 'Barcode', 'Inventory', 'Reports'],
  }),
  createConceptProject({
    slug: 'traveldesk-pro',
    title: 'TravelDesk Pro',
    eyebrow: 'Travel Agency',
    summary:
      'TravelDesk Pro is a management solution for small travel agencies that organize flights, hotels, tours and customer reservations.',
    description:
      'The application centralizes customers, packages, documents, suppliers, payments and booking information. It helps agencies prepare complete travel files and track upcoming departures and unpaid balances.',
    applicationType: 'Desktop travel-agency application',
    problem:
      'Travel agencies that keep reservations, customer documents and supplier information in separate files risk missing documents, payment confusion and incomplete travel information.',
    workflow:
      'The agency creates a customer profile, selects or creates a package, adds flights, hotels, activities and transport, records documents and payments, then generates a complete customer travel file.',
    features: [
      'Customer profiles with passport details and preferences',
      'Travel packages with destinations, hotels, transport and prices',
      'Reservation management for flights, hotels and excursions',
      'Passport, visa, insurance and booking document storage',
      'Supplier records for hotels, transport and guides',
      'Payment tracking and travel-file generation',
    ],
    technologies: ['Desktop app', 'Reservations', 'Documents', 'Suppliers', 'Payments'],
  }),
  createConceptProject({
    slug: 'associalink',
    title: 'AssociaLink',
    eyebrow: 'Nonprofit Platform',
    summary:
      'AssociaLink is a private platform for associations, charities, clubs and nonprofit organizations.',
    description:
      'The platform helps organizations manage members, donations, volunteers, beneficiaries, activities, expenses and transparency reports. It gives managers a clearer view of resources and how donations are used.',
    applicationType: 'Private web platform',
    problem:
      'Associations that use notebooks and spreadsheets for members, donations and expenses can struggle to report clearly and maintain transparency.',
    workflow:
      'Administrators register members, donors, volunteers and beneficiaries. Donations, expenses and activities are recorded, resources are linked to campaigns, and managers generate activity and financial reports.',
    features: [
      'Member records with responsibilities and membership status',
      'Donation tracking for money, products, donors and payment methods',
      'Beneficiary records and assistance history',
      'Volunteer availability, skills and participation tracking',
      'Activity and event management',
      'Expense tracking and transparency reports',
    ],
    technologies: ['Web platform', 'Donations', 'Volunteers', 'Expenses', 'Reports'],
  }),
  createConceptProject({
    slug: 'insuradesk',
    title: 'InsuraDesk',
    eyebrow: 'Insurance Agency',
    summary:
      'InsuraDesk is a customer and policy-management application for small insurance agencies and independent agents.',
    description:
      'The application organizes customers, insurance policies, payments, renewals, claims and documents. It gives agencies reliable follow-up for each policy and customer file.',
    applicationType: 'Desktop insurance-agency application',
    problem:
      'Insurance agencies must follow many policies with different expiration dates, and manual systems can cause missed renewals, incomplete claims and lost customer data.',
    workflow:
      'The agent creates a customer profile, registers policies, attaches contracts and documents, receives renewal reminders, and opens claim files when customers report incidents.',
    features: [
      'Customer profiles with identity, contact details and insured assets',
      'Policy records for vehicle, home, business, health or travel insurance',
      'Renewal reminders before expiration',
      'Payment and premium tracking',
      'Claim files with incidents, documents and status',
      'Document archive and agency reports',
    ],
    technologies: ['Desktop app', 'Policies', 'Renewals', 'Claims', 'Reports'],
  }),
  createConceptProject({
    slug: 'queuemate',
    title: 'QueueMate',
    eyebrow: 'Queue Management',
    summary:
      'QueueMate is a digital queue-management solution for clinics, public offices, banks and service centres.',
    description:
      'The system organizes waiting customers and directs them to the correct service desk. It improves reception clarity while giving management reports about waiting times, service duration and employee activity.',
    applicationType: 'Tablet application plus customer display screen',
    problem:
      'Unorganized waiting areas create confusion, disputes, long queues and poor customer experience, while teams cannot measure how long people wait or how many are served.',
    workflow:
      'Customers select a service on a tablet or kiosk, receive a queue number, employees call the next customer from their interface, and display screens show the current number and desk.',
    features: [
      'Digital ticket generation by service type',
      'Separate queues for payments, information, complaints and priority cases',
      'Customer display screen for current numbers and desks',
      'Employee interface for calling, transferring and completing tickets',
      'Priority management for appointments or urgent cases',
      'Waiting-time and service-performance reports',
    ],
    technologies: ['Tablet app', 'Display screen', 'Queue system', 'Priority rules', 'Analytics'],
  }),
  createConceptProject({
    slug: 'cashcontrol-lite',
    title: 'CashControl Lite',
    eyebrow: 'Financial Management',
    summary:
      'CashControl Lite is a simple cash and expense management application for small businesses, startups, associations and independent professionals.',
    description:
      'The application helps users understand where money enters, where it is spent and how much cash remains available. It focuses on income, expenses, categories, cashbox, bank balances, receipts and monthly reporting.',
    applicationType: 'Desktop financial-management application',
    problem:
      'Small businesses that record finances in notebooks or scattered spreadsheets struggle to understand current cash, control expenses and find supporting receipts.',
    workflow:
      'The administrator creates income and expense categories, records each operation with amount, date, payment method and receipt, and the app updates cash and bank balances before monthly reporting.',
    features: [
      'Income recording for sales, customer payments, fees and donations',
      'Expense recording for rent, salaries, subscriptions and purchases',
      'Transaction categories by project, department or payment method',
      'Physical cashbox and bank account tracking',
      'Receipt attachment for financial transactions',
      'Monthly reports and budget alerts',
    ],
    technologies: ['Desktop app', 'Finance', 'Cashbox', 'Receipts', 'Budget alerts'],
  }),
]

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
    slug: 'ai-chat-application',
    title: 'AI Chat Application',
    eyebrow: 'PFE Project',
    summary:
      'AI Chat Application is a full-stack intelligent chat app built as a PFE project at Holberton School in partnership with ALX.',
    description:
      'This project brings together modern real-time communication and AI assistance in one web application. It includes user authentication, image uploading, real-time messaging and Gemini API integration, with a clean Vite-based frontend and a MERN-style full-stack architecture.',
    role: 'PFE project developer at Holberton School in partnership with ALX',
    timeline: 'Holberton School / ALX PFE project',
    externalUrl: 'https://www.youtube.com/watch?v=kuk0CE7vWqM',
    demoUrl: 'https://www.youtube.com/embed/kuk0CE7vWqM',
    applicationType: 'Full-stack AI chat web application',
    problem:
      'Many chat apps handle messaging only, while AI tools often live separately. This project combines real-time communication, media sharing, authentication and AI responses in one practical application.',
    workflow:
      'Users authenticate, open conversations, exchange real-time messages, upload images and interact with AI-powered responses through Gemini API integration. The app keeps the experience focused on fast communication and intelligent assistance.',
    gallery: [],
    features: [
      'Real-time chat communication',
      'User authentication and protected access',
      'Image upload support inside conversations',
      'Gemini API integration for intelligent responses',
      'Modern Vite frontend experience',
      'Full-stack project structure for production-style development',
    ],
    technologies: ['MERN', 'Vite', 'Clerk', 'Gemini API', 'Real-time chat'],
  },
  {
    slug: 'ai-image-generator',
    title: 'AI Image Generator',
    eyebrow: 'Academic Project',
    summary:
      'AI Image Generator is a Python desktop application created while studying software engineering to test text-to-image models.',
    description:
      'This project was a smaller experimental application focused on learning how pretrained AI image models can be integrated into a desktop interface. It uses a Hugging Face model to transform text prompts into generated images through a simple Tkinter application.',
    role: 'Software engineering learning project',
    timeline: 'Holberton School / ALX learning project',
    externalUrl: 'https://github.com/Zfastroot/',
    applicationType: 'Python desktop AI image generation application',
    problem:
      'Testing generative AI models can be technical and command-line heavy. This project makes the experiment easier by wrapping prompt input and image output in a simple desktop interface.',
    workflow:
      'The user writes a prompt in the desktop app. The application sends it through a pretrained Hugging Face model, waits for the generated result and displays the output image inside the interface.',
    gallery: [],
    features: [
      'Text prompt input for image generation',
      'Pretrained Hugging Face model integration',
      'Desktop interface built with Tkinter',
      'Generated image preview inside the app',
      'Small experimental AI workflow for model testing',
      'Python-based implementation for fast prototyping',
    ],
    technologies: ['Python', 'Hugging Face', 'Tkinter', 'AI model testing', 'Desktop app'],
  },
  {
    slug: 'gochat-mobile-application',
    title: 'GoChat Mobile Application',
    eyebrow: 'Graduation Project',
    summary:
      'GoChat is a cross-platform real-time messaging application built as a final-year Computer Science PFE project.',
    description:
      'GoChat was designed as a social chat application with the expected features of a modern messaging product: users, friends, online presence, real-time conversations and message exchange. It focuses on communication rather than video-feed scrolling, using Flutter for the mobile experience and WebSocket.io for live messaging.',
    role: 'Computer Science graduation project developer',
    timeline: 'Bachelor degree PFE project',
    externalUrl: 'https://www.youtube.com/watch?v=jPb68yEq5k8',
    demoUrl: 'https://www.youtube.com/embed/jPb68yEq5k8',
    applicationType: 'Cross-platform mobile real-time chat application',
    problem:
      'A graduation chat app needs to prove real product behavior: user accounts, friends, online presence and live messaging, instead of only static screens or basic message storage.',
    workflow:
      'Users sign in, manage friends, see who is online and open real-time conversations. Messages are exchanged instantly through WebSocket.io, while the Flutter interface keeps the mobile experience smooth across platforms.',
    gallery: [],
    features: [
      'Real-time one-to-one messaging',
      'Online presence and friend-focused communication',
      'Cross-platform mobile interface',
      'WebSocket.io live communication layer',
      'Chat flows inspired by modern social messaging apps',
      'Graduation-ready PFE project structure',
    ],
    technologies: ['Flutter', 'WebSocket.io', 'Mobile app', 'Real-time chat', 'PFE project'],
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
    externalUrl: 'https://www.tiktok.com/@fhamni.academy',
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
  ...additionalProjectDetails,
]

export function getProjectDetail(slug) {
  return projectDetails.find((project) => project.slug === slug)
}
