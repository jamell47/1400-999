import { useRef, useState, useMemo, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pricingConfig } from '../config/pricing';
import './Pricing.css';

gsap.registerPlugin(ScrollTrigger);

const categories = Object.keys(pricingConfig.categories);

export default function Pricing() {
  const sectionRef = useRef(null);
  const [selections, setSelections] = useState(() => {
    const saved = localStorage.getItem('advenware-pricing-selections');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return getDefaultSelections();
      }
    }
    return getDefaultSelections();
  });
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  useEffect(() => {
    localStorage.setItem('advenware-pricing-selections', JSON.stringify(selections));
  }, [selections]);

  const { total, breakdown } = useMemo(() => pricingConfig.calculateTotal(selections), [selections]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pricing-category-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pricing-categories',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.pricing-calculator',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pricing-calculator',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePackageChange = (categoryKey, packageKey) => {
    setSelections(prev => ({
      ...prev,
      [categoryKey]: { ...prev[categoryKey], package: packageKey }
    }));
  };

  const handleAddonToggle = (categoryKey, addonKey) => {
    setSelections(prev => {
      const current = prev[categoryKey] || { package: 'starter', addons: [] };
      const addons = current.addons.includes(addonKey)
        ? current.addons.filter(a => a !== addonKey)
        : [...current.addons, addonKey];
      return { ...prev, [categoryKey]: { ...current, addons } };
    });
  };

  const isAddonSelected = (categoryKey, addonKey) => {
    return selections[categoryKey]?.addons?.includes(addonKey) || false;
  };

  const getCategoryTotal = (categoryKey) => {
    const selection = selections[categoryKey];
    if (!selection) return 0;
    const category = pricingConfig.categories[categoryKey];
    let total = 0;
    const pkg = category.packages[selection.package];
    if (pkg) total += pkg.price;
    selection.addons?.forEach(addonKey => {
      const addon = category.addons[addonKey];
      if (addon) total += addon.price;
    });
    return total;
  };

  return (
    <section id="pricing" ref={sectionRef} className="pricing section" aria-labelledby="pricing-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">Investment Calculator</span>
          <h2 id="pricing-title" className="section-title">Transparent Pricing</h2>
          <p className="section-description">
            Select your requirements and get an instant quotation. All prices in KES. No hidden fees.
          </p>
        </header>

        <div className="pricing-layout">
          <div className="pricing-categories reveal">
            {categories.map((categoryKey, i) => {
              const category = pricingConfig.categories[categoryKey];
              return (
                <button
                  key={categoryKey}
                  className={`pricing-category-card ${activeCategory === categoryKey ? 'active' : ''}`}
                  onClick={() => setActiveCategory(categoryKey)}
                  style={{ '--index': i }}
                >
                  <div className="category-icon" aria-hidden="true">
                    <CategoryIcon name={category.icon} size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="category-title">{category.label}</h3>
                  <p className="category-desc">From {pricingConfig.formatPrice(category.packages.starter.price)}</p>
                  <span className="category-select">Select</span>
                </button>
              );
            })}
          </div>

          <div className="pricing-calculator reveal">
            <div className="calculator-header">
              <h3 className="calculator-title">{pricingConfig.categories[activeCategory].label}</h3>
              <p className="calculator-subtitle">Configure your {pricingConfig.categories[activeCategory].label.toLowerCase()} package</p>
            </div>

            <div className="calculator-packages">
              {Object.entries(pricingConfig.categories[activeCategory].packages).map(([pkgKey, pkg]) => (
                <PackageOption
                  key={pkgKey}
                  packageKey={pkgKey}
                  pkg={pkg}
                  isSelected={selections[activeCategory]?.package === pkgKey}
                  onSelect={() => handlePackageChange(activeCategory, pkgKey)}
                  price={pkg.price}
                />
              ))}
            </div>

            <div className="calculator-addons">
              <h4 className="addons-title">Add-ons</h4>
              <div className="addons-grid">
                {Object.entries(pricingConfig.categories[activeCategory].addons).map(([addonKey, addon]) => (
                  <AddonOption
                    key={addonKey}
                    addonKey={addonKey}
                    addon={addon}
                    isSelected={isAddonSelected(activeCategory, addonKey)}
                    onToggle={() => handleAddonToggle(activeCategory, addonKey)}
                  />
                ))}
              </div>
            </div>

            <div className="calculator-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{pricingConfig.formatPrice(getCategoryTotal(activeCategory))}</span>
              </div>
              <div className="summary-row total">
                <span>Total (This Category)</span>
                <span>{pricingConfig.formatPrice(getCategoryTotal(activeCategory))}</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-row grand-total">
                <span>Grand Total (All Categories)</span>
                <span>{pricingConfig.formatPrice(total)}</span>
              </div>
              <button className="btn btn-primary btn-full focus-ring" onClick={() => scrollToQuote()}>
                Get Full Quotation on WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="pricing-breakdown reveal" role="region" aria-label="Quotation breakdown">
          <h3 className="breakdown-title">Full Quotation Breakdown</h3>
          <div className="breakdown-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Package / Add-on</th>
                  <th scope="col">Type</th>
                  <th scope="col">Price (KES)</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.map((item, i) => (
                  <tr key={i}>
                    <td>{item.category}</td>
                    <td>{item.package}</td>
                    <td>
                      <span className={`type-badge ${item.type}`}>
                        {item.type === 'package' ? 'Package' : item.recurring ? 'Add-on (Recurring)' : 'Add-on'}
                      </span>
                    </td>
                    <td>{pricingConfig.formatPrice(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {breakdown.length === 0 && (
            <p className="breakdown-empty">Select packages and add-ons to see the breakdown.</p>
          )}
        </div>

        <div className="pricing-notes reveal">
          <h4>Important Notes</h4>
          <ul>
            <li>All prices are in Kenyan Shillings (KES) and exclusive of VAT (16%)</li>
            <li>Prices are indicative starting points; final quotation depends on detailed requirements</li>
            <li>Recurring add-ons are billed monthly unless otherwise specified</li>
            <li>Payment terms: 40% deposit, 30% at midpoint, 30% on delivery</li>
            <li>Support periods begin from project launch date</li>
            <li>Custom requirements and enterprise contracts negotiated separately</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function getDefaultSelections() {
  const defaults = {};
  categories.forEach(cat => {
    defaults[cat] = { package: 'starter', addons: [] };
  });
  return defaults;
}

function scrollToQuote() {
  const element = document.querySelector('#quote');
  if (element) {
    const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
    const targetPosition = element.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }
}

function CategoryIcon({ name, size, strokeWidth }) {
  const icons = {
    globe: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    smartphone: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    briefcase: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    'credit-card': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
    server: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    )
  };
  return icons[name] || icons.globe;
}

function PackageOption({ packageKey, pkg, isSelected, onSelect, price }) {
  return (
    <button
      className={`package-option ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      role="radio"
      aria-checked={isSelected}
    >
      <div className="package-header">
        <span className="package-name">{pkg.name}</span>
        <span className="package-price">{pricingConfig.formatPrice(price)}</span>
      </div>
      <p className="package-desc">{pkg.description}</p>
      <ul className="package-features">
        {pkg.features.map((feature, i) => (
          <li key={i}><span className="feature-check" aria-hidden="true" /> {feature}</li>
        ))}
      </ul>
      {pkg.notIncluded.length > 0 && (
        <ul className="package-not-included">
          {pkg.notIncluded.map((item, i) => (
            <li key={i}><span className="feature-cross" aria-hidden="true" /> {item}</li>
          ))}
        </ul>
      )}
      {pkg.recommended && (
        <span className="package-recommended">Recommended</span>
      )}
    </button>
  );
}

function AddonOption({ addonKey, addon, isSelected, onToggle }) {
  return (
    <label className={`addon-option ${isSelected ? 'selected' : ''}`}>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="addon-checkbox"
      />
      <span className="addon-label">{addon.name}</span>
      <span className="addon-price">{pricingConfig.formatPrice(addon.price)}{addon.recurring ? '/mo' : ''}</span>
    </label>
  );
}