export const services = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortTitle: 'Web Development',
    icon: 'globe',
    description: 'We build modern, performant websites that convert visitors into customers. From marketing sites to complex web applications.',
    longDescription: 'Our website development service covers the full spectrum: strategic planning, UX/UI design, front-end development with modern frameworks, CMS integration, SEO optimization, and ongoing maintenance. We specialize in React, Next.js, WordPress, Webflow, and headless CMS architectures.',
    features: [
      'Custom Design Systems',
      'Responsive & Mobile-First',
      'CMS Integration (WordPress, Webflow, Headless)',
      'Performance Optimization',
      'SEO-Ready Architecture',
      'Accessibility Compliance (WCAG 2.1)',
      'E-commerce Integration',
      'Multi-language Support'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'WordPress', 'Webflow', 'Strapi', 'Sanity', 'Tailwind CSS'],
    startingPrice: 85000,
    category: 'Digital Presence',
    order: 1
  },
  {
    id: 'mobile-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    icon: 'smartphone',
    description: 'Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.',
    longDescription: 'We develop production-ready mobile applications using React Native and Flutter for cross-platform efficiency, or Swift/Kotlin for native performance. Our process includes discovery, prototyping, development, testing, app store deployment, and post-launch support.',
    features: [
      'Cross-Platform (React Native, Flutter)',
      'Native iOS (Swift) & Android (Kotlin)',
      'Custom Backend & API Development',
      'Real-time Features (Chat, Live Data)',
      'Push Notifications',
      'In-App Purchases & Subscriptions',
      'Offline-First Architecture',
      'App Store Optimization (ASO)'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'GraphQL', 'Expo'],
    startingPrice: 285000,
    category: 'Digital Products',
    order: 2
  },
  {
    id: 'bms',
    title: 'Business Management Systems',
    shortTitle: 'BMS/ERP',
    icon: 'briefcase',
    description: 'Comprehensive business management software that streamlines operations, automates workflows, and drives growth.',
    longDescription: 'Our Business Management Systems (BMS) are modular, scalable platforms tailored to your operations. From CRM and project management to HR, finance, and inventory — we build unified systems that replace disconnected tools and spreadsheets.',
    features: [
      'CRM & Sales Pipeline',
      'Project & Task Management',
      'HR, Payroll & Attendance',
      'Inventory & Procurement',
      'Invoicing & Accounting Integration',
      'Workflow Automation',
      'Business Intelligence & Reporting',
      'Multi-entity & Multi-currency'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Docker', 'Kubernetes', 'GraphQL', 'Redis'],
    startingPrice: 175000,
    category: 'Business Operations',
    order: 3
  },
  {
    id: 'pos',
    title: 'Point of Sale Systems',
    shortTitle: 'POS Systems',
    icon: 'credit-card',
    description: 'Modern POS solutions for retail, hospitality, and service businesses — reliable, fast, and feature-rich.',
    longDescription: 'Our POS systems are built for speed and reliability. They handle complex inventory, multi-location management, customer loyalty, employee scheduling, and integrate with accounting, e-commerce, and delivery platforms. Works offline, syncs when online.',
    features: [
      'Sales & Inventory Management',
      'Multi-location & Franchise Support',
      'Customer Loyalty & CRM',
      'Employee Management & Shifts',
      'Kitchen Display System (KDS)',
      'Accounting & E-commerce Sync',
      'Offline-First Architecture',
      'Hardware Agnostic'
    ],
    technologies: ['React', 'Electron', 'Node.js', 'SQLite', 'PostgreSQL', 'TypeScript', 'WebSockets', 'Docker'],
    startingPrice: 95000,
    category: 'Business Operations',
    order: 4
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    icon: 'code',
    description: 'Tailored software solutions for unique business challenges — from internal tools to customer-facing platforms.',
    longDescription: 'When off-the-shelf software doesn\'t fit, we build custom. We partner with you to understand your processes, design the right architecture, and deliver maintainable, scalable software. We work across web, desktop, mobile, and cloud.',
    features: [
      'Requirements Engineering',
      'System Architecture & Design',
      'Full-Cycle Development',
      'Legacy System Modernization',
      'API & Integration Development',
      'Automated Testing & CI/CD',
      'DevOps & Cloud Infrastructure',
      'Ongoing Support & Evolution'
    ],
    technologies: ['React', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes'],
    startingPrice: 350000,
    category: 'Engineering',
    order: 5
  },
  {
    id: 'saas',
    title: 'SaaS Solutions',
    shortTitle: 'SaaS Platforms',
    icon: 'server',
    description: 'End-to-end SaaS product development — from MVP to scalable multi-tenant platforms with billing, analytics, and marketplace.',
    longDescription: 'We help founders and enterprises build SaaS products. Our expertise covers multi-tenant architecture, subscription billing, feature flags, customer portals, API ecosystems, and compliance. We\'ve built platforms serving thousands of tenants.',
    features: [
      'Multi-Tenant Architecture',
      'Subscription Billing & Pricing Engine',
      'Feature Flags & Entitlements',
      'Customer & Admin Portals',
      'Public API & Webhooks',
      'Usage Analytics & Metering',
      'Integrations Marketplace',
      'Compliance & Security (SOC2 Ready)'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS', 'Kubernetes', 'GraphQL', 'TypeScript'],
    startingPrice: 425000,
    category: 'Digital Products',
    order: 6
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    shortTitle: 'Transformation',
    icon: 'zap',
    description: 'Strategic consulting and implementation to modernize your technology, processes, and culture.',
    longDescription: 'Digital transformation is more than technology — it\'s about reimagining how your organization creates value. We assess your current state, define a target architecture, and guide implementation across people, processes, and platforms.',
    features: [
      'Technology Strategy & Roadmap',
      'Legacy Modernization',
      'Cloud Migration & Optimization',
      'Process Automation (RPA, AI)',
      'Data Strategy & Analytics',
      'Change Management',
      'Team Upskilling & Hiring',
      'Governance & Compliance'
    ],
    technologies: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Python', 'AI/ML', 'Data Engineering'],
    startingPrice: 500000,
    category: 'Strategy',
    order: 7
  }
];

export default services;