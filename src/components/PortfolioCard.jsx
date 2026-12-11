import { useState, useRef, useEffect } from 'react';
import { ExternalLink, ArrowRight, Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './PortfolioCard.css';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioCard({ project, index }) {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <article
      ref={cardRef}
      className={`portfolio-card ${isExpanded ? 'expanded' : ''} ${project.featured ? 'featured' : ''}`}
      style={{ '--index': index }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-expanded={isExpanded}
      aria-label={isExpanded ? `Close ${project.name} details` : `View ${project.name} details`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="portfolio-media">
        <div className="portfolio-image-wrapper">
          <img
            src={project.image}
            alt={`${project.name} - ${project.tagline}`}
            className={`portfolio-image ${imageLoaded ? 'loaded' : ''}`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {!imageLoaded && (
            <div className="image-placeholder" aria-hidden="true">
              <div className="placeholder-shimmer" />
            </div>
          )}
        </div>

        <div className="portfolio-overlay">
          <div className="portfolio-links">
            {project.links.website && (
              <a
                href={project.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link focus-ring"
                aria-label={`Visit ${project.name} website`}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={18} strokeWidth={2} />
                <span>Visit Website</span>
              </a>
            )}
            {project.links.dashboard && (
              <a
                href={project.links.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link focus-ring"
                aria-label={`View ${project.name} dashboard`}
                onClick={(e) => e.stopPropagation()}
              >
                <ArrowRight size={18} strokeWidth={2} />
                <span>View Dashboard</span>
              </a>
            )}
            {project.links.appStore && (
              <a
                href={project.links.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link focus-ring"
                aria-label={`${project.name} on App Store`}
                onClick={(e) => e.stopPropagation()}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} aria-hidden="true">
                  <path d="M18.71 8.21c.39-.39.39-1.03 0-1.41l-2.34-2.34c-.39-.39-1.03-.39-1.41 0l-3.12 3.12-1.73-4.41c-.15-.39-.57-.39-.72 0l-1.61 4.13H5.21c-.39 0-.72.33-.72.72v5.09c0 .39.33.72.72.72h2.65l1.28 3.27c.15.39.57.39.72 0l1.92-4.91 2.9 3.02c.39.39 1.03.39 1.41 0l2.59-2.59 3.12 3.12c.39.39 1.03.39 1.41 0l2.34-2.34c.39-.39.39-1.03 0-1.41l-4.55-4.55z"/>
                </svg>
                <span>App Store</span>
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link focus-ring"
                aria-label={`${project.name} on Play Store`}
                onClick={(e) => e.stopPropagation()}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} aria-hidden="true">
                  <path d="M12.54 1.45c.34-.06.68.06.93.27.17.14.28.35.28.56l.52 9.36c0 .52-.84.59-1.21.32l-.51-1.32h-6.39l-.67 1.32c-.37.28-1.21.21-1.21-.32l.63-9.36c0-.21.11-.42.28-.56.26-.21.59-.09.83.27.36.53 1.08 1.19 2.12 1.43.15.04.25.18.25.32v4.1c0 .39-.53.44-.76.2l-1.67-1.68c-.33-.33-.93-.09-1.02.38l-.76 4.12c-.06.34.25.65.59.65h4.26c.34 0 .65-.31.59-.65l-.76-4.12c-.1-.47-.7-.71-1.02-.38l-1.67 1.68c-.23.23-.76.19-.76-.2v-4.1c0-.14.1-.28.25-.32 1.04-.24 1.77-.9 2.12-1.43zM9.56 13.52l-1.23 1.25 1.42 4.95c.05.18.22.32.41.32h4.6c.19 0 .36-.14.41-.32l1.42-4.95-1.23-1.25h-2.95v-1.58c0-.53-.76-.53-.76 0v1.58H9.56zm-.32-2.16v-1.58c0-.53.76-.53.76 0v1.58H9.24zm5.76 2.16H15c-.53 0-.76-.19-.76-.76s.23-.76.76-.76h2.95c.53 0 .76.19.76.76s-.23.76-.76.76zM12 6.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                <span>Play Store</span>
              </a>
            )}
          </div>
        </div>

        {project.featured && (
          <div className="portfolio-featured-badge" aria-label="Featured project">
            <Check size={14} strokeWidth={2.5} />
            <span>Featured</span>
          </div>
        )}
      </div>

      <div className="portfolio-content">
        <div className="portfolio-meta">
          <span className="portfolio-category">{project.category}</span>
          <span className="portfolio-year">{project.year}</span>
        </div>

        <h3 className="portfolio-title">{project.name}</h3>
        <p className="portfolio-tagline">{project.tagline}</p>
        <p className="portfolio-description">{project.description}</p>

        <div className="portfolio-tech">
          {project.technologies.slice(0, 6).map((tech, i) => (
            <span key={i} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="portfolio-outcomes">
          <h4 className="outcomes-title">Key Outcomes</h4>
          <ul className="outcomes-list">
            {project.outcomes.map((outcome, i) => (
              <li key={i} className="outcome-item">
                <span className="outcome-dot" aria-hidden="true" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="portfolio-details">
          <div className="detail-row">
            <span className="detail-label">Client</span>
            <span className="detail-value">{project.client}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Duration</span>
            <span className="detail-value">{project.duration}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Team Size</span>
            <span className="detail-value">{project.teamSize} engineers</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status</span>
            <span className={`detail-value status-${project.status.toLowerCase()}`}>{project.status}</span>
          </div>
        </div>
      </div>

      <div className="portfolio-expand-hint" aria-hidden="true">
        <ArrowRight size={16} strokeWidth={2} />
        <span>Click to explore</span>
      </div>
    </article>
  );
}