import {
  TbBallTennis, TbBrandWhatsapp, TbBriefcase, TbBuildingStore, TbChartBar, TbCode, TbConfetti,
  TbFileCertificate, TbHeartHandshake, TbId, TbLeaf, TbMapPin, TbMessageReport, TbMilk, TbPackages,
  TbPalette, TbPepper, TbPlant2, TbRobot, TbSchool, TbShoppingCart, TbStethoscope, TbToolsKitchen2,
  TbUsersGroup, TbWorld,
} from 'react-icons/tb'

// `accent` tints the generated cover of every project in the category.
export const categories = {
  web: { label: 'Web Apps', accent: '#f3b35d' },
  mobile: { label: 'Mobile Apps', accent: '#60a5fa' },
  ai: { label: 'AI & ML', accent: '#a78bfa' },
  shopify: { label: 'Shopify', accent: '#8fce6b' },
  wordpress: { label: 'WordPress', accent: '#2dd4bf' },
}

const shopifyTech = ['Liquid', 'HTML', 'CSS', 'JavaScript', 'Shopify Ajax Cart API', 'Shopify CLI']
const shopifyBase =
  "It is a custom Online Store 2.0 theme built on Shopify's Skeleton Theme, with sections the store owner can edit in the Theme Editor."

/*
 * To add a project, append an object here. The cards, filters, counts and details dialog update themselves.
 * Required: slug (unique, used in the URL), title, subtitle, category, icon, summary, about, sections, tech.
 * Optional: featured, role, company, status, links [{ label, href }].
 * Cover image: add src/assets/projects/<slug>.webp (see projectImages.js); otherwise a cover is generated.
 */
export const projects = [
  {
    slug: 'kare-ons-herbal',
    title: 'Kare Ons Herbal',
    subtitle: 'Ayurvedic online store',
    category: 'web',
    featured: true,
    icon: TbLeaf,
    summary: 'A complete direct-to-consumer store for an Ayurvedic wellness brand, with its own admin panel.',
    about:
      'Kare Ons Herbal sells tablets, oils, syrups, creams and hair care across India. I built the storefront and the admin panel as one Laravel application, covering the full path from browsing to delivery.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Product catalogue with search, filters, wishlist, reviews with photos and back-in-stock alerts',
          'Cart, coupons, checkout, order tracking and cash on delivery, with a Razorpay integration ready to switch on',
          'Email OTP login for customers and two-factor login for staff',
          'Admin panel for products, orders, inventory, customers, reports, content and staff permissions',
          'GST calculation, plus PDF invoices, packing slips and shipping labels',
          'Automatic cart reminders, review requests, database backups and error tracking',
          'More than 400 automated tests',
        ],
      },
    ],
    tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Alpine.js', 'Tailwind CSS', 'Vite', 'Razorpay', 'Cloudinary', 'DomPDF', 'PHPUnit'],
    role: 'Freelance full-stack developer (design, development, deployment, ongoing updates)',
    status: 'In development',
    links: [{ label: 'Visit website', href: 'https://kareonsherbal.com' }],
  },
  {
    slug: 'uhc',
    title: 'UHC (Unified Health Clinics)',
    subtitle: 'Healthcare platform',
    category: 'web',
    featured: true,
    icon: TbStethoscope,
    summary: 'Patients book doctors online or in clinic, and doctors rent clinic space.',
    about:
      'UHC combines a doctor appointment system with a medical co-working space. Patients, doctors, reception staff and administrators each get the tools they need.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Doctor search by date and time, with profiles and live availability',
          'Booking, cancelling and rescheduling, with protection against double booking',
          'Prepaid appointments through Razorpay',
          'Online consultation links and private prescription files',
          'Clinic space listings with monthly and hourly rental enquiries',
          'Role-based access, multi-factor login for privileged users and an audit log',
        ],
      },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Laravel 12', 'Laravel Sanctum', 'MySQL', 'Razorpay'],
    role: 'Full-stack developer',
    status: 'In development',
  },
  {
    slug: 'pr-studio',
    title: 'PR Studio',
    subtitle: 'WhatsApp campaign platform',
    category: 'web',
    featured: true,
    icon: TbBrandWhatsapp,
    summary: 'A web app for sending WhatsApp campaigns with interactive buttons and tracking the results.',
    about:
      'PR Studio helps businesses message contacts who have opted in, using the official WhatsApp Business Cloud API. It handles contacts, templates, campaigns, replies and reports in one place.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Contact import from CSV and Excel, with phone number validation',
          'Message templates, media and bulk campaigns',
          'Shared inbox for conversations, with automatic replies',
          'Delivery tracking through webhooks, plus campaign reports',
          'Background worker that processes messages from a PostgreSQL job queue',
          'Secure sessions using httpOnly cookies, user roles and audit logs',
        ],
      },
    ],
    tech: ['Next.js 16', 'NestJS', 'TypeScript', 'PostgreSQL (Supabase)', 'WhatsApp Cloud API', 'React 19', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'Playwright'],
    role: 'Full-stack developer',
    status: 'In development',
  },
  {
    slug: 'tirvona',
    title: 'Tirvona',
    subtitle: 'Ashram booking and pilgrim travel',
    category: 'mobile',
    featured: true,
    icon: TbMapPin,
    summary: 'Mobile apps and services for booking ashram stays and rides at pilgrimage destinations.',
    about:
      'Tirvona helps pilgrims book stays in places such as Rishikesh, Haridwar, Vrindavan and Varanasi. A second product, Tirvona Rides, connects travellers with local drivers.',
    sections: [
      {
        title: 'Stays app',
        items: [
          'Room and food booking, online payments and cancellation',
          'Dashboard for ashram owners',
          'Google sign-in, push notifications, voice input, and language and currency options',
          'Android release on Google Play and an automated iOS build',
        ],
      },
      {
        title: 'Tirvona Rides',
        items: [
          'Ride booking with pickup and destination search, routes and live driver updates',
          'Razorpay and cash payments, promo codes, peak-hour pricing and commission rules',
          'WhatsApp OTP login, SOS with audio recording, and driver approval',
          'Admin panel for ride types, prices, drivers and ride circuits',
        ],
      },
    ],
    tech: ['Flutter', 'Dart', 'NestJS', 'MongoDB', 'Socket.IO', 'Riverpod', 'TypeScript', 'React 19', 'PostgreSQL (Supabase)', 'Redis', 'Firebase Cloud Messaging', 'Google Maps', 'Razorpay'],
    role: 'Mobile app developer for the stays app; developer of the Tirvona Rides API and admin panel; contributor to payments and notifications in the main backend. Team project.',
  },
  {
    slug: 'tradevistar',
    title: 'TradeVistar',
    subtitle: 'B2B marketplace mobile apps',
    category: 'mobile',
    featured: true,
    icon: TbBuildingStore,
    summary: 'Buyer and seller mobile apps for an India-focused B2B marketplace.',
    about:
      'TradeVistar connects businesses that buy and sell in bulk. The wider platform covers product discovery, quotation requests, orders, payments and logistics. I worked on its React Native apps, alongside a NestJS and PostgreSQL backend.',
    sections: [
      {
        title: 'Key features of the platform',
        items: [
          'Product and supplier search, saved items and cart',
          'Requests for quotation, quotation comparison and samples',
          'Orders, payments, returns and shipment tracking',
          'Seller onboarding, catalogue, inventory and payouts',
        ],
      },
    ],
    tech: ['React Native 0.87', 'React 19', 'TypeScript', 'TanStack Query', 'React Navigation', 'Firebase'],
    role: 'Mobile app developer. Team project.',
  },
  {
    slug: 'testpilot-ai',
    title: 'TestPilot AI',
    subtitle: 'Production-readiness agent',
    category: 'ai',
    featured: true,
    icon: TbRobot,
    summary: 'A command-line tool that uses Claude to help check whether an app is ready for production.',
    about:
      'TestPilot AI examines a code repository, works out how it is built and runs it in an isolated Docker environment. The goal is an evidence-based list of what must be fixed before release.',
    sections: [
      {
        title: 'Built so far',
        items: [
          'Repository analysis that detects components, databases and external services',
          'A Claude review step that drafts the test configuration',
          'Docker sandbox that starts the app and reports how far it runs',
          'Model routing, caching and cost tracking for AI calls',
        ],
      },
      {
        title: 'Planned',
        items: ['Automated browser, security and performance testing with Playwright, Semgrep, Trivy, k6 and Lighthouse'],
      },
    ],
    tech: ['Python 3.12', 'Claude API', 'Docker', 'Typer', 'Pydantic', 'SQLAlchemy', 'Pytest', 'Ruff', 'mypy'],
    role: 'Creator and sole developer',
    status: 'Early development',
  },
  {
    slug: 'kare-ons-field-force-erp',
    title: 'Kare Ons Field Force ERP',
    subtitle: 'Field team management',
    category: 'web',
    icon: TbBriefcase,
    summary: 'A system for managing the daily work of medical representatives.',
    about:
      'Representatives record their visits, orders and expenses, and managers follow field activity from an admin dashboard.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Attendance with check-in and check-out, leave and expenses',
          'Doctor and chemist visits, including products and samples given',
          'Order management and daily reports',
          'Dashboard with key figures, top performers and an activity feed',
          'REST API for a mobile app',
        ],
      },
    ],
    tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Laravel Sanctum', 'Spatie Permission', 'CI/CD'],
    role: 'Full-stack developer',
  },
  {
    slug: 'teambees',
    title: 'TeamBees and Digital Bees',
    subtitle: 'Corporate website',
    category: 'web',
    icon: TbUsersGroup,
    summary: 'A content-managed website for a B2B technology and talent company.',
    about:
      'TeamBees offers services across seven practices, including talent, AI, digital, marketing and quality engineering. The project also includes a microsite for its Digital Bees practice.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Pages for practices, industries, regions, technologies and case studies',
          'Admin editing for pages, services, blogs, FAQs and SEO details',
          'Lead forms and call booking',
          'Structured data, redirects and other technical SEO',
          'Responsive design with accessibility checks in CI',
        ],
      },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Laravel 12', 'MySQL', 'Tailwind CSS', 'Framer Motion', 'Meilisearch', 'Docker', 'Playwright'],
    role: 'Full-stack developer in a small team',
  },
  {
    slug: 'techmate-industries',
    title: 'Techmate Industries',
    subtitle: 'Commercial kitchen equipment',
    category: 'web',
    icon: TbToolsKitchen2,
    summary: 'A product catalogue and lead management system for a B2B equipment supplier.',
    about:
      'Techmate supplies commercial kitchen, bakery and refrigeration equipment. Buyers explore the catalogue and request quotes, and the sales team manages those requests in the admin panel.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Product catalogue with categories, brands and filters',
          'Enquiry, quote request and distributor application forms',
          'Admin panel for leads, follow-ups, quotations and content',
          'Four levels of staff access',
          'Fast, search-friendly pages that refresh when content changes',
          'More than 200 automated tests',
        ],
      },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Laravel 12', 'Filament 4', 'Tailwind CSS', 'MySQL', 'DomPDF'],
    role: 'Full-stack developer',
  },
  {
    slug: 'eurorank',
    title: 'EuroRank',
    subtitle: 'Study-abroad consultancy',
    category: 'web',
    icon: TbSchool,
    summary: 'A website for students planning to study in Germany and Italy.',
    about:
      "EuroRank covers university admissions, IELTS preparation, German and Italian courses, and document attestation. I rebuilt the company's older PHP site as a modern web application.",
    sections: [
      {
        title: 'Key features',
        items: [
          'Country guides with universities, living costs, visas and requirements',
          'Service pages, blog, FAQs, testimonials and success stories',
          'Contact and newsletter forms',
          'Content served from a REST API',
          'Automated deployment with GitHub Actions',
        ],
      },
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Laravel 12', 'MySQL', 'Tailwind CSS 4', 'TanStack Query', 'Zod', 'GitHub Actions'],
    role: 'Full-stack developer',
  },
  {
    slug: 'apna-developer',
    title: 'Apna Developer (Vexoriq)',
    subtitle: 'Software company website',
    category: 'web',
    icon: TbCode,
    summary: 'A company website with a content and lead management panel.',
    about:
      'This is the website for our software and digital services team. Almost all of its content is managed from the admin panel.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Service, project, team, blog and review pages',
          'Project cost estimator',
          'Lead management with notes, files, history and email alerts',
          'User roles, spam protection and private file storage',
          'Sitemap, structured data and share images for SEO',
        ],
      },
    ],
    tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Alpine.js', 'Tailwind CSS', 'Vite', 'Hostinger'],
    role: 'Full-stack developer in a team of four',
  },
  {
    slug: 'csc',
    title: 'CSC',
    subtitle: 'Citizen and business services',
    category: 'web',
    icon: TbFileCertificate,
    summary: 'A lead-generation website for document and business registration services.',
    about:
      'Visitors can learn about services such as PAN, Aadhaar, GST registration, trade licences and FSSAI, then send an enquiry to the company.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Service pages with required documents and step-by-step processes',
          'Enquiry form, with an admin area for follow-up notes',
          'Admin management for services, blogs, FAQs, media, legal pages and settings',
          'Secure admin login',
        ],
      },
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Laravel 12', 'MySQL', 'Tailwind CSS', 'Framer Motion', 'Laravel Sanctum'],
    role: 'Full-stack developer',
  },
  {
    slug: 'artistiqe',
    title: 'Artistiqe',
    subtitle: 'Online art marketplace',
    category: 'web',
    icon: TbPalette,
    summary: 'A multi-vendor marketplace for artists, galleries and collectors.',
    about:
      'Artistiqe supports art sales, auctions and seller shops. I took over an existing codebase, then secured, repaired and deployed it.',
    sections: [
      {
        title: 'My work',
        items: [
          'Removed malware and hardened the application',
          'Fixed conflicting routes and enabled caching and compression',
          'Moved images to Cloudinary and improved the database',
          'Set up automated deployment to cPanel',
        ],
      },
    ],
    tech: ['Laravel 10', 'PHP 8.2', 'MySQL', 'Blade', 'Cloudinary', 'cPanel', 'CI/CD'],
    role: 'Laravel developer (security, performance, deployment)',
  },
  {
    slug: 'job-portal',
    title: 'Job Portal',
    subtitle: 'Recruitment platform',
    category: 'web',
    icon: TbId,
    summary: 'A job portal with separate areas for candidates, employers and administrators.',
    about:
      'Candidates build profiles and apply for jobs, employers manage openings and applicants, and administrators control the platform.',
    sections: [
      {
        title: 'Platform features',
        items: [
          'Candidate profiles, CV management and application tracking',
          'Job posting, featured jobs and custom hiring stages',
          'Subscription plans, roles and permissions, and multiple languages',
        ],
      },
      {
        title: 'My work',
        items: [
          'Redesigned the home, job search, job details and dashboard pages',
          'Improved search filters, job forms and validation',
          'Worked on candidate subscriptions and fixed job subscription problems',
          'Set up automated deployment',
        ],
      },
    ],
    tech: ['Laravel 10', 'Livewire 3', 'Alpine.js', 'Bootstrap', 'MySQL', 'Stripe', 'PayPal', 'Paystack', 'CI/CD'],
    role: 'Full-stack developer',
  },
  {
    slug: 'o2-farms',
    title: 'O2 Farms',
    subtitle: 'Dairy brand',
    category: 'shopify',
    icon: TbMilk,
    summary: 'A storefront for a premium dairy brand selling ghee, paneer, milk and curd.',
    about: `A Shopify storefront for a premium dairy brand selling ghee, paneer, milk and curd. ${shopifyBase}`,
    sections: [
      {
        title: 'Key features',
        items: [
          'Cart drawer with product suggestions',
          'Quick view, wishlist and recently viewed products',
          'Predictive search',
          'Video reviews and recipes',
          'WhatsApp button',
        ],
      },
    ],
    tech: shopifyTech,
    role: 'Shopify theme developer',
    company: 'CIPL',
  },
  {
    slug: 'why-not-natural',
    title: 'Why not Natural',
    subtitle: 'Ayurvedic products',
    category: 'shopify',
    icon: TbPlant2,
    summary: 'A storefront for an Ayurvedic and natural products brand.',
    about: `A Shopify storefront for an Ayurvedic and natural products brand. ${shopifyBase}`,
    sections: [
      {
        title: 'Key features',
        items: [
          'Shopping by concern and a ritual finder',
          'Bundles and ingredient stories',
          'Filtered collections',
          'Pincode check',
          'Detailed product page',
        ],
      },
    ],
    tech: shopifyTech,
    role: 'Shopify theme developer',
    company: 'CIPL',
    status: 'In development',
  },
  {
    slug: 'masala-store',
    title: 'Masala Store',
    subtitle: 'Indian spice brand',
    category: 'shopify',
    icon: TbPepper,
    summary: 'A storefront for a premium spice brand, with shopping by dish and recipes linked to products.',
    about: `A Shopify storefront for a premium spice brand. ${shopifyBase}`,
    sections: [
      {
        title: 'Key features',
        items: [
          'Shopping by dish, with recipes linked to products',
          'Combo packs and video reels',
          'Predictive search and a cart drawer',
          'Structured content in Shopify metafields and metaobjects',
        ],
      },
    ],
    tech: shopifyTech,
    role: 'Shopify theme developer',
    company: 'CIPL',
    status: 'In development',
  },
  {
    slug: 'dreamland-banquet',
    title: 'Dreamland Banquet',
    subtitle: 'Wedding and event venue',
    category: 'wordpress',
    icon: TbConfetti,
    summary: 'A client-managed WordPress rebuild of an 11-page static site for a banquet venue in Noida.',
    about:
      'A rebuild of an 11-page static PHP site for a banquet venue in Noida. I replaced it with a custom WordPress theme and a companion plugin, so the client can manage the content.',
    sections: [
      {
        title: 'Key features',
        items: [
          'Pages for halls, occasions and services',
          'Photo albums',
          'Food menus with a PDF after enquiry',
          'Booking enquiries',
          'Mobile-friendly layouts',
        ],
      },
    ],
    tech: ['WordPress', 'PHP 8.1', 'Custom theme', 'Custom plugin', 'JavaScript', 'CSS'],
    role: 'WordPress developer',
    company: 'CIPL',
  },
  {
    slug: 'mulyam',
    title: 'Mulyam',
    subtitle: 'Student wellbeing services',
    category: 'wordpress',
    icon: TbHeartHandshake,
    summary: "A website for a service that helps schools support students' mental health and wellbeing.",
    about:
      "A website for a specialist service that helps schools support students' mental health, neurodiversity and wellbeing.",
    sections: [
      {
        title: 'Key features',
        items: [
          'Services, training, team, success stories, blog, location and contact pages',
          'Enquiry handling',
          'Content managed from a dedicated admin menu',
        ],
      },
    ],
    tech: ['WordPress', 'PHP 8', 'Custom theme', 'Custom post types', 'JavaScript', 'CSS'],
    role: 'WordPress developer',
    company: 'CIPL',
  },
  {
    slug: 'velocrix-cricket-academy',
    title: 'Velocrix Cricket Academy',
    subtitle: 'Sports academy website',
    category: 'wordpress',
    icon: TbBallTennis,
    summary: 'A custom WordPress website for a cricket academy, plus a standalone interactive 3D version.',
    about:
      'A website for a cricket academy, built as a custom WordPress theme without a page builder. I also worked on a standalone interactive 3D version.',
    sections: [
      {
        title: 'Website',
        items: ['Coaching programmes, coaches and facilities', 'Pricing, admissions and registration'],
      },
      {
        title: '3D version',
        items: [
          'Scroll-driven story',
          'Ball delivery lab and batting stance studio',
          'Small nets game',
          'Forms that send to WhatsApp',
        ],
      },
    ],
    tech: ['WordPress', 'PHP', 'JavaScript', 'Three.js', 'CSS', 'Node.js'],
    role: 'WordPress and frontend developer',
    company: 'CIPL',
  },
  {
    slug: 'avnika',
    title: 'Avnika',
    subtitle: 'Business website',
    category: 'wordpress',
    icon: TbWorld,
    summary: 'A business website with product, service and blog sections.',
    about: 'A business website with product, service and blog sections, designed with reusable global styles.',
    sections: [
      {
        title: 'Key features',
        items: ['Product listing and detail pages', 'Service pages and blog', 'Appointment booking form'],
      },
    ],
    tech: ['WordPress', 'Elementor', 'Forminator', 'CSS', 'JavaScript', 'WordPress REST API'],
    role: 'WordPress developer',
    company: 'CIPL',
  },
  {
    slug: 'inventory-management-system',
    title: 'Inventory Management System',
    subtitle: 'Role-based stock tracking',
    category: 'web',
    icon: TbPackages,
    summary: 'A role-based inventory system with real-time tracking and email authentication.',
    about:
      'Built and deployed a role-based inventory system with real-time tracking and email authentication, designed REST APIs, and integrated PostgreSQL for scalable data management.',
    sections: [
      {
        title: 'Key features',
        items: ['Role-based system', 'Real-time inventory tracking', 'Email authentication', 'REST APIs', 'PDF and Excel export'],
      },
    ],
    tech: ['Django', 'DRF', 'PostgreSQL', 'Bootstrap'],
    links: [{ label: 'Live demo', href: 'https://inventory-ywaz.onrender.com' }],
  },
  {
    slug: 'sms-spam-detection',
    title: 'SMS Spam Detection App',
    subtitle: 'Text classification',
    category: 'ai',
    icon: TbMessageReport,
    summary: 'A machine learning app that identifies spam messages with around 97% accuracy.',
    about:
      'Implemented text preprocessing, TF-IDF vectorization, and Naive Bayes based classification to identify spam messages, with performance reaching around 97% accuracy.',
    sections: [
      {
        title: 'Key features',
        items: ['Text preprocessing', 'TF-IDF vectorization', 'Naive Bayes classification', 'Streamlit interface'],
      },
    ],
    tech: ['Python', 'Scikit-learn', 'Streamlit'],
    links: [{ label: 'Live demo', href: 'https://spam-detection-sachin.streamlit.app' }],
  },
  {
    slug: 'algorithm-visualizer',
    title: 'Algorithm Visualizer',
    subtitle: 'Interactive DSA learning',
    category: 'web',
    icon: TbChartBar,
    summary: 'An interactive app that visualizes sorting and searching algorithms step by step.',
    about:
      'Developed an interactive React-based application to visualize sorting and searching algorithms step by step, with real-time animations and complexity comparison for better conceptual clarity.',
    sections: [
      {
        title: 'Key features',
        items: ['Step-by-step sorting and searching', 'Real-time animation', 'Complexity comparison'],
      },
    ],
    tech: ['JavaScript', 'React', 'DSA Concepts'],
    links: [
      { label: 'Live demo', href: 'https://algo-visualisation.vercel.app' },
      { label: 'GitHub profile', href: 'https://github.com/smaurya4941' },
    ],
  },
  {
    slug: 'arnnuts',
    title: 'ArnNuts Backend Work',
    subtitle: 'E-commerce and SEO tooling',
    category: 'web',
    icon: TbShoppingCart,
    summary: 'Backend features for an e-commerce platform and related SEO analytics tooling.',
    about:
      'Contributed backend features for an e-commerce platform and related SEO analytics tooling, including SerpAPI integration and automated background updates using Laravel Queues and Scheduler.',
    sections: [
      {
        title: 'My work',
        items: ['Backend features for the ArnNuts store', 'SerpAPI integration', 'Background updates with Laravel Queues and Scheduler'],
      },
    ],
    tech: ['PHP', 'Laravel', 'MySQL', 'SerpAPI'],
    role: 'PHP Laravel Developer',
  },
]
