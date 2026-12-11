import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PortfolioCard from './PortfolioCard';
import { projects } from '../data/projects';
import './Portfolio.css';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = ['all', ...new Set(projects.map(p => p.category.split(' / ')[0]))];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current?.querySelectorAll('.portfolio-card'),
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category.split(' / ')[0] === activeFilter);

  return (
    <section id="portfolio" ref={sectionRef} className="portfolio section" aria-labelledby="portfolio-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">Our Work</span>
          <h2 id="portfolio-title" className="section-title">Selected Projects</h2>
          <p className="section-description">
            A curated selection of digital products and platforms we have engineered for clients across industries and continents.
          </p>
        </header>

        <div className="portfolio-filter reveal" role="tablist" aria-label="Project categories">
          {categories.map((category, i) => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              role="tab"
              aria-selected={activeFilter === category}
              aria-controls={`portfolio-panel-${category}`}
              id={`portfolio-tab-${category}`}
              onClick={() => setActiveFilter(category)}
            >
              {category === 'all' ? 'All Projects' : category}
            </button>
          ))}
        </div>

        <div
          ref={gridRef}
          id="portfolio-panel-all"
          role="tabpanel"
          aria-labelledby="portfolio-tab-all"
          className="portfolio-grid"
        >
          {filteredProjects.map((project, i) => (
            <PortfolioCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="portfolio-empty reveal">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}