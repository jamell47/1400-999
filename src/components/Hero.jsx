import { useRef, useEffect } from 'react';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import Earth3D from './Earth3D';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const heroStats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '50+', label: 'Active Clients' },
  { value: '12', label: 'Countries Served' },
  { value: '98%', label: 'Client Retention' }
];

export default function Hero() {
  const heroRef = useRef(null);
  const earthRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);
  const descriptorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(textRef.current?.querySelector('.hero-headline'),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, delay: 0.2 }
      )
      .fromTo(textRef.current?.querySelector('.hero-description'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.6'
      )
      .fromTo(statsRef.current?.querySelectorAll('.stat-item'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }, '-=0.4'
      )
      .fromTo(ctaRef.current?.querySelectorAll('.btn'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.3'
      )
      .fromTo(descriptorRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.2'
      );

      if (earthRef.current) {
        gsap.fromTo(earthRef.current,
          { scale: 0.9, opacity: 0, rotationY: -0.5 },
          {
            scale: 1,
            opacity: 1,
            rotationY: 0,
            duration: 1.5,
            ease: 'power3.out',
            delay: 0.3
          }
        );
      }

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          if (earthRef.current) {
            gsap.to(earthRef.current, {
              y: self.progress * -100,
              rotationY: self.progress * 0.5,
              ease: 'none',
              duration: 0.1
            });
          }
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient-orb orb-1" />
        <div className="hero-gradient-orb orb-2" />
      </div>

      <div className="hero-container container">
        <div className="hero-grid">
          <div className="hero-content" ref={textRef}>
            <div className="hero-badge" aria-hidden="true">
              <span className="badge-dot" />
              <span>ADVENWARE SYSTEMS | TECHNOLOGY & INNOVATION</span>
            </div>

            <h1 id="hero-title" className="hero-headline animate-text-reveal">
              <span>BUILDING THE</span>
              <br />
              <span>DIGITAL FUTURE.</span>
            </h1>

            <p className="hero-description">
              We engineer intelligent digital experiences, powerful software and scalable technology solutions that move businesses forward.
            </p>

            <div className="hero-stats" ref={statsRef} role="list" aria-label="Company statistics">
              {heroStats.map((stat, i) => (
                <div key={stat.label} className="stat-item" role="listitem">
                  <div className="stat-value" data-value={stat.value}>{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="hero-cta" ref={ctaRef}>
              <button
                className="btn btn-primary btn-lg focus-ring"
                onClick={() => scrollToSection('#services')}
              >
                Explore Our Services
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
              <button
                className="btn btn-secondary btn-lg focus-ring"
                onClick={() => scrollToSection('#quote')}
              >
                Start a Project
              </button>
            </div>

            <div className="hero-descriptor" ref={descriptorRef}>
              <span className="descriptor-text">ADVENWARE SYSTEMS</span>
              <span className="descriptor-separator" aria-hidden="true">|</span>
              <span className="descriptor-text">TECHNOLOGY & INNOVATION</span>
            </div>
          </div>

          <div className="hero-visual" ref={earthRef}>
            <div className="earth-container">
              <Earth3D />
            </div>

            <div className="scroll-indicator" aria-hidden="true">
              <MousePointer2 size={24} strokeWidth={1.5} />
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}