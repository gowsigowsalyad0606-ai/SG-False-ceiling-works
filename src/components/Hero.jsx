import { useEffect, useRef } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { CONTACT } from '../config';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      requestAnimationFrame(() => {
        el.classList.add('hero--loaded');
      });
    }
  }, []);

  const scrollTo = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      const y = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__overlay" />
      <div className="hero__content container">
        <div className="hero__badge">SG FALSE CEILING WORKS</div>
        <h1 className="hero__title">
          Elevate Your Space with
          <br />
          <span className="hero__title-accent">Beautiful False Ceilings</span>
        </h1>
        <p className="hero__subtitle">
          Premium false ceiling solutions for homes and commercial spaces.
          <br />
          Based in Coimbatore, serving across Tamil Nadu.
        </p>
        <div className="hero__actions">
          <button className="btn btn-primary" onClick={() => scrollTo('#projects')}>
            Explore Our Projects
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <MessageCircle size={18} />
            Get a Free Quote
          </a>
        </div>
      </div>
      <button
        className="hero__scroll-indicator"
        onClick={() => scrollTo('#about')}
        aria-label="Scroll down"
      >
        <span className="hero__scroll-text">Scroll</span>
        <ArrowDown size={16} className="hero__scroll-arrow" />
      </button>
    </section>
  );
};

export default Hero;
