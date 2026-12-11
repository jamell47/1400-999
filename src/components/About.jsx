import { useRef, useEffect } from 'react';
import { Target, Zap, Shield, Globe, Code2, Users } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Target,
    title: 'Precision Engineering',
    description: 'We architect software with meticulous attention to detail, ensuring every line of code serves a purpose and every system scales elegantly.'
  },
  {
    icon: Zap,
    title: 'Innovation First',
    description: 'We stay ahead of technology curves, adopting emerging tools and methodologies that give our clients competitive advantages.'
  },
  {
    icon: Shield,
    title: 'Security by Design',
    description: "Security isn't an afterthought. We build compliance, encryption, and threat modeling into every layer from day one."
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'With clients across 12+ countries, we build solutions that work across cultures, regulations, and infrastructures.'
  },
  {
    icon: Code2,
    title: 'Clean Architecture',
    description: 'Maintainable, testable, and documented codebases that your team can own and evolve long after we deliver.'
  },
  {
    icon: Users,
    title: 'Partnership Approach',
    description: "We don't just deliver projects—we become an extension of your team, invested in your long-term success."
  }
];

const milestones = [
  { year: '2018', label: 'Founded', description: 'Started as a boutique web development studio in Nairobi' },
  { year: '2019', label: 'First SaaS', description: 'Launched our first multi-tenant SaaS platform for fintech' },
  { year: '2020', label: 'Team Growth', description: 'Expanded to 15 engineers across web, mobile, and cloud' },
  { year: '2021', label: 'Enterprise', description: 'Delivered first enterprise BMS for healthcare network' },
  { year: '2022', label: 'Pan-African', description: 'Africapay processes payments across 5 African countries' },
  { year: '2023', label: 'Global Reach', description: 'Opened offices in Dubai and London; 150+ projects delivered' },
  { year: '2024', label: 'AI Integration', description: 'Launched AI-powered features across our product suite' }
];

export default function About() {
  const sectionRef = useRef(null);
  const valuesRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(valuesRef.current?.querySelectorAll('.value-card'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(timelineRef.current?.querySelectorAll('.timeline-item'),
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.timeline-line',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about section" aria-labelledby="about-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">Who We Are</span>
          <h2 id="about-title" className="section-title">Building Technology That Matters</h2>
          <p className="section-description">
            Advenware Systems is a technology company founded on a simple belief: software should solve real problems, not create new ones. Since 2018, we have engineered digital solutions for businesses across Africa, Europe, the Middle East, and beyond.
          </p>
        </header>

        <div className="about-grid">
          <div className="about-content reveal-left">
            <h3 className="about-subtitle">Our Approach</h3>
            <div className="about-text">
              <p>
                We combine deep technical expertise with a pragmatic understanding of business. Every project begins with discovery—understanding your constraints, your users, and your definition of success. Then we architect, build, and iterate.
              </p>
              <p>
                Our team of 25+ engineers, designers, and product specialists has delivered over 150 projects ranging from startup MVPs to enterprise-grade platforms serving millions of users. We don\\'t outsource—every line of code is written by our full-time team.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-number">25+</span>
                <span className="highlight-label">Full-time Engineers</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">150+</span>
                <span className="highlight-label">Projects Delivered</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">12+</span>
                <span className="highlight-label">Countries Served</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">98%</span>
                <span className="highlight-label">Client Retention</span>
              </div>
            </div>
          </div>

          <div className="about-values reveal-right" ref={valuesRef}>
            <h3 className="values-title">What Drives Us</h3>
            <div className="values-grid">
              {values.map((value, i) => (
                <article key={value.title} className="value-card" style={{ '--index': i }}>
                  <div className="value-icon">
                    <value.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="timeline-section reveal" ref={timelineRef}>
          <h3 className="timeline-title">Our Journey</h3>
          <div className="timeline">
            <div className="timeline-line" aria-hidden="true" />
            {milestones.map((milestone, i) => (
              <article key={milestone.year} className="timeline-item" style={{ '--index': i }}>
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-dot" />
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h4 className="timeline-label">{milestone.label}</h4>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}