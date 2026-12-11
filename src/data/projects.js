export const projects = [
  {
    id: 'africapay',
    name: 'Africapay',
    tagline: 'Pan-African Payment Gateway',
    category: 'Fintech / SaaS',
    description: 'Africapay is a comprehensive payment gateway enabling businesses across Africa to accept online payments via mobile money, cards, and bank transfers. The platform supports multi-currency settlements, automated reconciliation, and provides merchants with a unified dashboard for transaction management, analytics, and payouts.',
    longDescription: 'Built as a multi-tenant SaaS platform, Africapay integrates with major mobile money providers (M-Pesa, Airtel Money, MTN MoMo), card networks (Visa, Mastercard), and local bank switches across Kenya, Uganda, Tanzania, Ghana, and Nigeria. The system handles high-volume transaction processing with PCI-DSS compliant infrastructure, real-time fraud detection, and automated settlement cycles. Merchants access a white-label dashboard with customizable checkout flows, subscription billing, and detailed financial reporting.',
    image: '/images/projects/africapay.jpg',
    images: [
      '/images/projects/africapay-dashboard.jpg',
      '/images/projects/africapay-checkout.jpg',
      '/images/projects/africapay-analytics.jpg'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS', 'Stripe', 'M-Pesa API', 'Docker'],
    features: [
      'Multi-country mobile money integration',
      'Card payment processing (Visa/Mastercard)',
      'Automated reconciliation & settlements',
      'White-label merchant dashboard',
      'Subscription & recurring billing',
      'Real-time fraud monitoring',
      'PCI-DSS Level 1 compliant',
      'RESTful API & webhooks',
      'Multi-currency support (KES, UGX, TZS, GHS, NGN, USD)',
      'Automated tax calculation & reporting'
    ],
    outcomes: [
      'Processing 50,000+ transactions daily',
      '99.9% uptime SLA',
      'Sub-200ms API response times',
      'Serving 2,000+ active merchants'
    ],
    client: 'Africapay Limited',
    duration: '18 months',
    teamSize: 12,
    year: 2023,
    status: 'Live',
    links: {
      website: 'https://africapay.com',
      dashboard: 'https://dashboard.africapay.com'
    },
    featured: true,
    order: 1
  },
  {
    id: 'mfarmer',
    name: 'M-Farmer',
    tagline: 'Agricultural Management Platform',
    category: 'AgriTech / BMS',
    description: 'M-Farmer is a digital platform connecting smallholder farmers to markets, financial services, and agronomic advisory. The system digitizes the agricultural value chain from input procurement to harvest sales.',
    longDescription: 'The platform comprises a farmer mobile app (React Native), field agent portal, buyer marketplace, and admin console. Farmers access weather-indexed insurance, input financing, and direct market linkages. Field agents use offline-capable tools for farm profiling, crop monitoring, and yield estimation. Buyers (processors, exporters) source traceable produce with quality grading. The admin console provides program managers with real-time dashboards for portfolio monitoring, impact measurement, and compliance reporting.',
    image: '/images/projects/mfarmer.jpg',
    images: [
      '/images/projects/mfarmer-mobile.jpg',
      '/images/projects/mfarmer-portal.jpg',
      '/images/projects/mfarmer-marketplace.jpg'
    ],
    technologies: ['React Native', 'React', 'Node.js', 'PostgreSQL', 'PostGIS', 'AWS', 'Firebase', 'Mapbox', 'Docker'],
    features: [
      'Farmer profiling & farm mapping (GIS)',
      'Crop calendar & advisory notifications',
      'Input financing & credit scoring',
      'Weather-indexed insurance integration',
      'Harvest quality grading & traceability',
      'Buyer marketplace with escrow payments',
      'Field agent offline data collection',
      'Real-time portfolio analytics',
      'Multi-language support (English, Swahili, Kikuyu)',
      'USSD gateway for feature phones'
    ],
    outcomes: [
      '45,000+ registered farmers',
      '12 counties coverage in Kenya',
      '30% income increase for active farmers',
      '95% loan repayment rate'
    ],
    client: 'AgriTech Solutions Kenya',
    duration: '24 months',
    teamSize: 15,
    year: 2022,
    status: 'Live',
    links: {
      website: 'https://mfarmer.ke',
      appStore: 'https://apps.apple.com/app/mfarmer',
      playStore: 'https://play.google.com/store/apps/details?id=com.mfarmer'
    },
    featured: true,
    order: 2
  },
  {
    id: 'retailpro',
    name: 'RetailPro POS',
    tagline: 'Multi-location Retail POS System',
    category: 'Retail / POS',
    description: 'RetailPro is a cloud-based Point of Sale system designed for multi-location retail chains. It unifies sales, inventory, customer loyalty, and analytics across all outlets with real-time synchronization.',
    longDescription: 'Built on Electron for desktop reliability with cloud sync, RetailPro handles complex retail operations: matrix inventory (size/color variants), serialized items, layaways, special orders, and multi-currency. The system integrates with major payment processors, e-commerce platforms (Shopify, WooCommerce), accounting (QuickBooks, Xero), and ERP systems. Headquarters gets a centralized dashboard for inventory allocation, transfer management, price updates, and consolidated reporting across all locations. Works offline with automatic conflict resolution on reconnect.',
    image: '/images/projects/retailpro.jpg',
    images: [
      '/images/projects/retailpro-register.jpg',
      '/images/projects/retailpro-hq-dashboard.jpg',
      '/images/projects/retailpro-inventory.jpg'
    ],
    technologies: ['React', 'Electron', 'Node.js', 'SQLite', 'PostgreSQL', 'TypeScript', 'WebSockets', 'AWS', 'Docker'],
    features: [
      'Matrix inventory (variants, bundles, serials)',
      'Multi-location stock transfers',
      'Customer loyalty & CRM',
      'Employee roles & permissions',
      'Integrated payments (PesaPal, DPO, Stripe)',
      'E-commerce sync (Shopify, WooCommerce)',
      'Accounting integration (QuickBooks, Xero)',
      'Offline-first with auto-sync',
      'Centralized HQ management console',
      'Hardware agnostic (receipt printers, scanners, cash drawers)'
    ],
    outcomes: [
      'Deployed across 38 retail locations',
      'Processing 15,000+ transactions/day',
      '99.95% transaction success rate',
      '40% reduction in stock discrepancies'
    ],
    client: 'East Africa Retail Group',
    duration: '14 months',
    teamSize: 10,
    year: 2023,
    status: 'Live',
    links: {
      website: 'https://retailpro.africa'
    },
    featured: true,
    order: 3
  },
  {
    id: 'healthlink',
    name: 'HealthLink',
    tagline: 'Hospital Management Information System',
    category: 'HealthTech / BMS',
    description: 'HealthLink is a comprehensive Hospital Management Information System (HMIS) covering patient registration, clinical workflows, pharmacy, laboratory, billing, and analytics for multi-facility healthcare networks.',
    longDescription: 'The system digitizes the complete patient journey: appointment scheduling, triage, consultation, lab/radiology orders, pharmacy dispensing, inpatient management, surgery scheduling, and discharge. Clinical modules support customizable templates, clinical decision support, and HL7/FHIR interoperability. Revenue cycle management handles insurance claims (NHIF, private), pre-authorization, and automated billing. The analytics module provides clinical, operational, and financial dashboards for hospital leadership. Deployed across a network of 7 hospitals and 23 clinics.',
    image: '/images/projects/healthlink.jpg',
    images: [
      '/images/projects/healthlink-emr.jpg',
      '/images/projects/healthlink-pharmacy.jpg',
      '/images/projects/healthlink-analytics.jpg'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'HL7/FHIR', 'Docker', 'Kubernetes', 'AWS', 'TypeScript'],
    features: [
      'Electronic Medical Records (EMR)',
      'Appointment & queue management',
      'Clinical decision support',
      'Lab & radiology integration (HL7)',
      'Pharmacy & inventory management',
      'Inpatient & surgery management',
      'Insurance claims (NHIF, private)',
      'Revenue cycle management',
      'Multi-facility centralized administration',
      'Clinical & financial analytics dashboards'
    ],
    outcomes: [
      'Serving 7 hospitals, 23 clinics',
      '2.1M+ patient records',
      '60% reduction in patient wait times',
      '98% insurance claim acceptance rate'
    ],
    client: 'Rift Valley Healthcare Network',
    duration: '30 months',
    teamSize: 18,
    year: 2022,
    status: 'Live',
    links: {
      website: 'https://healthlink.africa'
    },
    featured: true,
    order: 4
  },
  {
    id: 'eduvault',
    name: 'EduVault',
    tagline: 'School Management & Learning Platform',
    category: 'EdTech / SaaS',
    description: 'EduVault is an integrated School Management System (SMS) and Learning Management System (LMS) for K-12 schools. It combines administration, academics, communication, and e-learning in one platform.',
    longDescription: 'The platform serves administrators, teachers, students, and parents through role-based portals. Administration handles admissions, fee management, timetabling, transport, library, hostel, and compliance reporting. Academics covers curriculum planning, lesson plans, assessments, grade books, and report cards with competency-based grading. The LMS delivers digital content, assignments, quizzes, virtual classrooms, and progress tracking. Parent portal provides real-time attendance, grades, fees, and communication. Mobile apps (iOS/Android) for all stakeholders. Multi-campus support with centralized governance.',
    image: '/images/projects/eduvault.jpg',
    images: [
      '/images/projects/eduvault-admin.jpg',
      '/images/projects/eduvault-lms.jpg',
      '/images/projects/eduvault-parent.jpg'
    ],
    technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'Firebase', 'AWS', 'WebRTC', 'Docker', 'TypeScript'],
    features: [
      'Admissions & student lifecycle',
      'Fee management & online payments',
      'Timetabling & scheduling engine',
      'Competency-based grade book',
      'LMS with virtual classrooms',
      'Parent & student mobile apps',
      'Transport & hostel management',
      'Library & asset tracking',
      'Compliance reporting (MOE)',
      'Multi-campus centralized governance'
    ],
    outcomes: [
      'Implemented in 42 schools',
      '28,000+ active students',
      '95% parent engagement rate',
      'Paperless administration achieved'
    ],
    client: 'EduVault Education Technologies',
    duration: '20 months',
    teamSize: 14,
    year: 2023,
    status: 'Live',
    links: {
      website: 'https://eduvault.education',
      appStore: 'https://apps.apple.com/app/eduvault',
      playStore: 'https://play.google.com/store/apps/details?id=com.eduvault'
    },
    featured: true,
    order: 5
  },
  {
    id: 'logistics360',
    name: 'Logistics360',
    tagline: 'Fleet & Logistics Management Platform',
    category: 'Logistics / SaaS',
    description: 'Logistics360 is an end-to-end fleet and logistics management platform for transport companies. It covers fleet tracking, route optimization, driver management, maintenance, compliance, and customer-facing shipment visibility.',
    longDescription: 'The platform integrates GPS telematics for real-time vehicle tracking, geofencing, and route deviation alerts. Route optimization engine considers traffic, vehicle capacity, delivery windows, and driver hours-of-service. Driver app manages assignments, electronic logs (ELD), vehicle inspections, and communication. Maintenance module schedules preventive maintenance, tracks costs, and manages vendor workflows. Customer portal provides shipment tracking, POD capture, and automated notifications. Analytics suite delivers fleet utilization, cost per km, fuel efficiency, and safety scores.',
    image: '/images/projects/logistics360.jpg',
    images: [
      '/images/projects/logistics360-fleet.jpg',
      '/images/projects/logistics360-driver.jpg',
      '/images/projects/logistics360-analytics.jpg'
    ],
    technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'PostGIS', 'Redis', 'MQTT', 'AWS IoT', 'Docker', 'Kubernetes'],
    features: [
      'Real-time GPS fleet tracking',
      'AI-powered route optimization',
      'Driver app with ELD compliance',
      'Preventive maintenance scheduling',
      'Fuel monitoring & analytics',
      'Customer shipment portal',
      'Electronic POD capture',
      'Automated notifications (SMS, Email, Push)',
      'Fleet utilization & cost analytics',
      'Multi-depot management'
    ],
    outcomes: [
      'Managing 350+ vehicles',
      '15% fuel cost reduction',
      '22% improvement in on-time delivery',
      'Zero compliance violations'
    ],
    client: 'TransEast Logistics',
    duration: '16 months',
    teamSize: 11,
    year: 2024,
    status: 'Live',
    links: {
      website: 'https://logistics360.africa'
    },
    featured: false,
    order: 6
  }
];

export default projects;