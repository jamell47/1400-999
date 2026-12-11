import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useScrollPosition, useClickOutside, useMediaQuery } from '../hooks';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const scrollY = useScrollPosition();
  const navRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    setIsScrolled(scrollY > 50);
  }, [scrollY]);

  useClickOutside(navRef, () => {
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    if (activeDropdown) setActiveDropdown(null);
  });

  const handleScrollTo = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = navRef.current?.offsetHeight || 80;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleDropdown = (label) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <nav
      ref={navRef}
      className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar-container container">
        <a href="#home" className="navbar-brand" aria-label="Advenware Systems Home">
          <svg className="navbar-logo" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect width="48" height="48" rx="8" fill="currentColor"/>
            <path d="M14 16h20M14 24h16M14 32h12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="navbar-brand-text">
            <span className="brand-name">Advenware</span>
            <span className="brand-suffix">Systems</span>
          </span>
        </a>

        <div className={`navbar-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="navbar-links" role="menubar">
            {navLinks.map((link) => (
              <li key={link.label} className="navbar-item" role="none">
                <a
                  href={link.href}
                  className="navbar-link"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a
              href="#quote"
              className="btn btn-primary navbar-cta focus-ring"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('#quote');
              }}
            >
              Get a Quote
            </a>
          </div>
        </div>

        <button
          className="navbar-toggle"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          className="navbar-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}