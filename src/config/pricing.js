export const pricingConfig = {
  currency: 'KES',
  locale: 'en-KE',

  categories: {
    website: {
      label: 'Website Development',
      icon: 'globe',
      packages: {
        starter: {
          name: 'Starter',
          price: 85000,
          description: 'Perfect for small businesses and personal brands',
          features: [
            'Up to 5 pages',
            'Responsive design',
            'CMS integration (WordPress)',
            'Basic SEO setup',
            'Contact form',
            'Google Analytics',
            'SSL certificate',
            '3 months support'
          ],
          notIncluded: [
            'E-commerce functionality',
            'Custom animations',
            'Multi-language',
            'Advanced integrations'
          ],
          recommended: false
        },
        professional: {
          name: 'Professional',
          price: 185000,
          description: 'Ideal for growing businesses needing more features',
          features: [
            'Up to 15 pages',
            'Custom design system',
            'CMS (WordPress/Webflow)',
            'Advanced SEO optimization',
            'Blog/News module',
            'Custom forms & CTAs',
            'Performance optimization',
            'SSL & security hardening',
            '6 months support',
            'Training session'
          ],
          notIncluded: [
            'E-commerce',
            'Custom web app features',
            'Multi-region deployment'
          ],
          recommended: true
        },
        enterprise: {
          name: 'Enterprise',
          price: 385000,
          description: 'Full-featured websites for large organizations',
          features: [
            'Unlimited pages',
            'Custom design & development',
            'Headless CMS (Strapi/Sanity)',
            'Enterprise SEO strategy',
            'Multi-language support',
            'Advanced analytics dashboard',
            'Custom integrations (CRM, ERP)',
            'SSO & role-based access',
            'Performance & security audits',
            '12 months priority support',
            'Team training & documentation',
            'SLA guarantee'
          ],
          notIncluded: [],
          recommended: false
        }
      },
      addons: {
        ecommerce: { name: 'E-commerce Integration', price: 120000 },
        multilingual: { name: 'Multi-language Setup', price: 45000 },
        customAnimations: { name: 'Custom Animations', price: 65000 },
        maintenance: { name: 'Monthly Maintenance', price: 15000, recurring: true },
        hosting: { name: 'Premium Hosting/Year', price: 25000, recurring: true },
        seoRetainer: { name: 'Monthly SEO Retainer', price: 35000, recurring: true }
      }
    },

    mobile: {
      label: 'Mobile Application Development',
      icon: 'smartphone',
      packages: {
        starter: {
          name: 'MVP',
          price: 285000,
          description: 'Minimum viable product for market validation',
          features: [
            'Single platform (iOS or Android)',
            'Up to 8 screens',
            'User authentication',
            'Basic API integration',
            'Push notifications',
            'Offline capability',
            'App store deployment',
            '3 months support'
          ],
          notIncluded: [
            'Both platforms',
            'Complex backend',
            'Advanced animations',
            'In-app purchases'
          ],
          recommended: false
        },
        professional: {
          name: 'Full Product',
          price: 585000,
          description: 'Production-ready app for both platforms',
          features: [
            'Cross-platform (React Native/Flutter)',
            'Up to 20 screens',
            'Complete user flows',
            'Custom backend API',
            'Database design & setup',
            'Push notifications',
            'In-app purchases/subscriptions',
            'Analytics & crash reporting',
            'App store optimization',
            '6 months support',
            'Source code delivery'
          ],
          notIncluded: [
            'Advanced AR/VR features',
            'Complex real-time features',
            'Enterprise SSO'
          ],
          recommended: true
        },
        enterprise: {
          name: 'Enterprise Suite',
          price: 1250000,
          description: 'Scalable mobile ecosystem for large organizations',
          features: [
            'Multi-platform (iOS, Android, Web)',
            'Unlimited screens & modules',
            'Micro-frontend architecture',
            'Custom backend & microservices',
            'Enterprise security & compliance',
            'SSO, MDM, VPN integration',
            'Real-time collaboration features',
            'Advanced offline sync',
            'Automated CI/CD pipelines',
            'Performance monitoring',
            '12 months dedicated support',
            'Team training & handover',
            'SLA with response times'
          ],
          notIncluded: [],
          recommended: false
        }
      },
      addons: {
        secondPlatform: { name: 'Second Platform', price: 185000 },
        backend: { name: 'Custom Backend Development', price: 220000 },
        realtime: { name: 'Real-time Features (Chat/Live)', price: 150000 },
        arvr: { name: 'AR/VR Integration', price: 350000 },
        maintenance: { name: 'Monthly Maintenance', price: 25000, recurring: true },
        updates: { name: 'Quarterly Feature Updates', price: 85000, recurring: true }
      }
    },

    pos: {
      label: 'Point of Sale Systems',
      icon: 'credit-card',
      packages: {
        starter: {
          name: 'Basic POS',
          price: 95000,
          description: 'Essential POS for small retail & food businesses',
          features: [
            'Sales & inventory tracking',
            'Cash & card payments',
            'Receipt printing',
            'Basic reporting',
            'Up to 2 registers',
            'Cloud backup',
            'Email support'
          ],
          notIncluded: [
            'Multi-location',
            'Advanced inventory',
            'Customer loyalty',
            'Integrations'
          ],
          recommended: false
        },
        professional: {
          name: 'Pro POS',
          price: 195000,
          description: 'Complete POS for growing businesses',
          features: [
            'Up to 5 registers',
            'Multi-location support',
            'Advanced inventory (variants, bundles)',
            'Customer management & loyalty',
            'Employee management & shifts',
            'Detailed analytics dashboard',
            'Accounting integration (QuickBooks/Xero)',
            'E-commerce sync',
            'Hardware compatibility',
            'Phone & email support'
          ],
          notIncluded: [
            'Custom hardware',
            'Franchise management',
            'Advanced API access'
          ],
          recommended: true
        },
        enterprise: {
          name: 'Enterprise POS',
          price: 425000,
          description: 'Scalable POS for chains & franchises',
          features: [
            'Unlimited registers & locations',
            'Franchise & multi-tenant support',
            'Centralized management console',
            'Custom workflows & permissions',
            'Advanced API & webhooks',
            'ERP integration (SAP, Oracle)',
            'Custom hardware support',
            'Offline-first architecture',
            'Dedicated account manager',
            '24/7 priority support',
            'SLA guarantee'
          ],
          notIncluded: [],
          recommended: false
        }
      },
      addons: {
        hardware: { name: 'POS Hardware Bundle', price: 85000 },
        loyalty: { name: 'Advanced Loyalty Program', price: 45000 },
        delivery: { name: 'Delivery Management', price: 65000 },
        kds: { name: 'Kitchen Display System', price: 35000 },
        maintenance: { name: 'Monthly Maintenance', price: 12000, recurring: true }
      }
    },

    bms: {
      label: 'Business Management Systems',
      icon: 'briefcase',
      packages: {
        starter: {
          name: 'Core BMS',
          price: 175000,
          description: 'Essential business management for SMEs',
          features: [
            'CRM & lead management',
            'Invoicing & billing',
            'Project & task tracking',
            'Document management',
            'Up to 10 users',
            'Role-based access',
            'Email integration',
            'Basic reporting'
          ],
          notIncluded: [
            'Advanced automation',
            'Custom modules',
            'API access',
            'Multi-currency'
          ],
          recommended: false
        },
        professional: {
          name: 'Professional BMS',
          price: 385000,
          description: 'Comprehensive system for growing teams',
          features: [
            'Full CRM pipeline',
            'Quotes, invoices, payments',
            'Project management (Gantt, Kanban)',
            'HR & payroll module',
            'Inventory & procurement',
            'Up to 50 users',
            'Workflow automation',
            'Custom fields & forms',
            'API access',
            'Advanced analytics',
            'Multi-currency & tax'
          ],
          notIncluded: [
            'Custom development',
            'On-premise deployment',
            'Dedicated infrastructure'
          ],
          recommended: true
        },
        enterprise: {
          name: 'Enterprise BMS',
          price: 850000,
          description: 'Full-suite ERP-grade system for large organizations',
          features: [
            'Unlimited users & modules',
            'Custom module development',
            'Advanced workflow engine',
            'Business intelligence & AI insights',
            'Multi-entity & consolidation',
            'On-premise or private cloud',
            'SSO & advanced security',
            'Audit trails & compliance',
            'Custom integrations',
            'Dedicated success manager',
            '24/7 support with SLA',
            'Source code escrow option'
          ],
          notIncluded: [],
          recommended: false
        }
      },
      addons: {
        hrModule: { name: 'Advanced HR & Payroll', price: 120000 },
        bi: { name: 'Business Intelligence Module', price: 185000 },
        automation: { name: 'Advanced Automation Engine', price: 95000 },
        api: { name: 'Extended API & Webhooks', price: 65000 },
        maintenance: { name: 'Monthly Maintenance', price: 35000, recurring: true }
      }
    },

    saas: {
      label: 'SaaS Solutions',
      icon: 'server',
      packages: {
        starter: {
          name: 'SaaS MVP',
          price: 425000,
          description: 'Launch your SaaS product quickly',
          features: [
            'Multi-tenant architecture',
            'Subscription billing (Stripe)',
            'User dashboard',
            'Admin panel',
            'Authentication & roles',
            'Email notifications',
            'Basic analytics',
            'Documentation',
            '3 months support'
          ],
          notIncluded: [
            'Advanced features',
            'Custom integrations',
            'White-label',
            'Enterprise security'
          ],
          recommended: false
        },
        professional: {
          name: 'Growth SaaS',
          price: 850000,
          description: 'Scalable SaaS platform for growth stage',
          features: [
            'Advanced multi-tenancy',
            'Flexible pricing engine',
            'Feature flags & permissions',
            'Customer portal',
            'Team collaboration',
            'API for customers',
            'Usage analytics',
            'Automated onboarding',
            'Integrations marketplace',
            '6 months support'
          ],
          notIncluded: [
            'White-label option',
            'On-premise deployment',
            'Custom SLA'
          ],
          recommended: true
        },
        enterprise: {
          name: 'Enterprise SaaS Platform',
          price: 1850000,
          description: 'Full-featured platform for scale & compliance',
          features: [
            'White-label & custom branding',
            'Private cloud / on-premise',
            'Advanced security (SOC2, ISO)',
            'Custom compliance modules',
            'Dedicated infrastructure',
            'Custom SLA & support',
            'Professional services included',
            'Source code access',
            'Migration assistance'
          ],
          notIncluded: [],
          recommended: false
        }
      },
      addons: {
        whitelabel: { name: 'White-label Setup', price: 285000 },
        marketplace: { name: 'Integrations Marketplace', price: 185000 },
        ai: { name: 'AI Features Module', price: 350000 },
        compliance: { name: 'Compliance Certification Support', price: 220000 },
        maintenance: { name: 'Monthly Platform Maintenance', price: 55000, recurring: true }
      }
    }
  },

  calculateTotal: (selections) => {
    let total = 0;
    const breakdown = [];

    Object.entries(selections).forEach(([categoryKey, selection]) => {
      const category = pricingConfig.categories[categoryKey];
      if (!category) return;

      const pkg = category.packages[selection.package];
      if (pkg) {
        total += pkg.price;
        breakdown.push({
          category: category.label,
          package: pkg.name,
          price: pkg.price,
          type: 'package'
        });
      }

      if (selection.addons) {
        selection.addons.forEach(addonKey => {
          const addon = category.addons[addonKey];
          if (addon) {
            total += addon.price;
            breakdown.push({
              category: category.label,
              package: addon.name,
              price: addon.price,
              type: 'addon',
              recurring: addon.recurring || false
            });
          }
        });
      }
    });

    return { total, breakdown };
  },

  formatPrice: (amount) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }
};

export default pricingConfig;