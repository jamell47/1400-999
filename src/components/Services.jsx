import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceCard from './ServiceCard';
import { services } from '../data/services';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', ...new Set(services.map(s => s.category))];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current?.querySelectorAll('.service-card'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" ref={sectionRef} className="services section" aria-labelledby="services-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">What We Do</span>
          <h2 id="services-title" className="section-title">Services & Expertise</h2>
          <p className="section-description">
            End-to-end technology services designed to accelerate your digital transformation. From strategy to implementation and beyond.
          </p>
        </header>

        <div className="services-filter reveal" role="tablist" aria-label="Service categories">
          {categories.map((category, i) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              role="tab"
              aria-selected={activeCategory === category}
              aria-controls={`services-panel-${category}`}
              id={`services-tab-${category}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === 'all' ? 'All Services' : category}
            </button>
          ))}
        </div>

        <div
          ref={cardsRef}
          id="services-panel-all"
          role="tabpanel"
          aria-labelledby="services-tab-all"
          className="services-grid"
        >
          {filteredServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="services-empty reveal">
            <p>No services found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}