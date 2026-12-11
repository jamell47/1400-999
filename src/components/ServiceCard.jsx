import { useRef, useState, useEffect } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ServiceCard.css';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  globe: 'Globe',
  smartphone: 'Smartphone',
  briefcase: 'Briefcase',
  'credit-card': 'CreditCard',
  code: 'Code',
  server: 'Server',
  zap: 'Zap'
};

const iconComponents = {
  Globe: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Smartphone: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  Briefcase: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  CreditCard: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  ),
  Code: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Server: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  Zap: ({ size, strokeWidth, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
};

export default function ServiceCard({ service, index }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 90%',
        onEnter: () => {
          gsap.to(cardRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
        },
        once: true
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const IconComponent = iconComponents[iconMap[service.icon] || 'Globe'];

  return (
    <article
      ref={cardRef}
      className={`service-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ '--index': index }}
    >
      <div className="service-icon">
        <IconComponent size={28} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <div className="service-content">
        <span className="service-category">{service.category}</span>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.shortTitle === service.title ? service.description.split('.')[0] + '.' : service.description}</p>

        <ul className="service-features" aria-label="Key features">
          {service.features.slice(0, 4).map((feature, i) => (
            <li key={i} className="service-feature">
              <span className="feature-dot" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="service-footer">
          <div className="service-tech">
            {service.technologies.slice(0, 4).map((tech, i) => (
              <span key={i} className="tech-tag">{tech}</span>
            ))}
          </div>

          <button className="service-link focus-ring" aria-label={`Learn more about ${service.title}`}>
            Learn More
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="service-badge">
        <span className="badge-label">From</span>
        <span className="badge-price">
          {new Intl.NumberFormat('en-KE', {
            style: 'currency',
            currency: 'KES',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          }).format(service.startingPrice)}
        </span>
      </div>
    </article>
  );
}