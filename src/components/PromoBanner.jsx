import { useRef, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';
import './PromoBanner.css';

const promoText = 'WE BUILD WEBSITES • MOBILE APPLICATIONS • BUSINESS MANAGEMENT SYSTEMS • POS SOLUTIONS • CUSTOM SOFTWARE • SAAS PLATFORMS • ';

export default function PromoBanner() {
  const bannerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const content = contentRef.current;
      if (!content) return;

      const textElements = content.querySelectorAll('.marquee-item');
      const totalWidth = Array.from(textElements).reduce((acc, el) => acc + el.offsetWidth, 0);
      const duration = totalWidth / 50;

      gsap.to(content, {
        x: -totalWidth,
        duration: duration,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => `${x}px`)
        }
      });

      bannerRef.current?.addEventListener('mouseenter', () => gsap.to(content, { timeScale: 0, duration: 0.3 }));
      bannerRef.current?.addEventListener('mouseleave', () => gsap.to(content, { timeScale: 1, duration: 0.3 }));
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  const items = useMemo(() => {
    const parts = promoText.split(' • ').filter(Boolean);
    return [...parts, ...parts];
  }, []);

  return (
    <div className="promo-banner" ref={bannerRef} aria-hidden="true" role="region" aria-label="Services overview">
      <div className="promo-track" ref={contentRef}>
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-separator" aria-hidden="true">•</span>
          </span>
        ))}
      </div>
      <div className="promo-gradient promo-gradient-left" aria-hidden="true" />
      <div className="promo-gradient promo-gradient-right" aria-hidden="true" />
    </div>
  );
}