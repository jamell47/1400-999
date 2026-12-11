import { ExternalLink, MessageSquare, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  services: [
    { label: 'Website Development', href: '#services' },
    { label: 'Mobile Applications', href: '#services' },
    { label: 'Business Management Systems', href: '#services' },
    { label: 'Point of Sale Systems', href: '#services' },
    { label: 'Custom Software Development', href: '#services' },
    { label: 'SaaS Solutions', href: '#services' },
    { label: 'Digital Transformation', href: '#services' }
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' }
  ],
  portfolio: [
    { label: 'Africapay', href: '#portfolio' },
    { label: 'M-Farmer', href: '#portfolio' },
    { label: 'RetailPro POS', href: '#portfolio' },
    { label: 'HealthLink', href: '#portfolio' },
    { label: 'EduVault', href: '#portfolio' },
    { label: 'Logistics360', href: '#portfolio' }
  ]
};

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/advenware-systems', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  )},
  { name: 'GitHub', href: 'https://github.com/advenware', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
  )},
  { name: 'Twitter', href: 'https://twitter.com/advenware', icon: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
  )}
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" aria-label="Advenware Systems Home">
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <rect width="48" height="48" rx="8" fill="currentColor"/>
                <path d="M14 16h20M14 24h16M14 32h12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <span className="footer-brand-text">
                <span className="brand-name">Advenware</span>
                <span className="brand-suffix">Systems</span>
              </span>
            </a>
            <p className="footer-tagline">Building the Digital Future.</p>
            <p className="footer-description">
              We engineer intelligent digital experiences, powerful software and scalable technology solutions that move businesses forward.
            </p>
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-nav" aria-label="Services">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Company">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Portfolio">
            <h4 className="footer-heading">Portfolio</h4>
            <ul className="footer-links">
              {footerLinks.portfolio.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h4 className="footer-heading">Contact</h4>
            <address className="footer-address">
              <a href="https://wa.me/254116144095" target="_blank" rel="noopener noreferrer" className="contact-item">
                <MessageSquare size={18} strokeWidth={2} />
                <span>+254 116 144 095</span>
              </a>
              <a href="mailto:allaboutdennis945@gmail.com" className="contact-item">
                <Mail size={18} strokeWidth={2} />
                <span>allaboutdennis945@gmail.com</span>
              </a>
              <div className="contact-item">
                <MapPin size={18} strokeWidth={2} />
                <span>Nairobi, Kenya</span>
              </div>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; {currentYear} Advenware Systems. All rights reserved.</p>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}