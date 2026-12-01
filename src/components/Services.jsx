import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../config';
import residentialCeilingImg from '../assets/images/WhatsApp Image 2026-11-28 at 1.02.35 PM (1).jpeg';
import commercialCeilingImg from '../assets/images/WhatsApp Image 2026-11-28 at 1.02.30 PM.jpeg';
import gypsumCeilingImg from '../assets/images/WhatsApp Image 2026-11-28 at 1.02.14 PM (1).jpeg';
import pvcCeilingImg from '../assets/images/WhatsApp Image 2026-11-28 at 1.02.34 PM.jpeg';
import coveCeilingImg from '../assets/images/WhatsApp Image 2026-11-28 at 1.02.31 PM (1).jpeg';
import './Services.css';

const serviceImages = {
  residential: residentialCeilingImg,
  commercial: commercialCeilingImg,
  gypsum: gypsumCeilingImg,
  pvc: pvcCeilingImg,
  'cove-lighting': coveCeilingImg,
};

const Services = () => {
  const sectionRef = useRef(null);
  const enabledServices = SERVICES.filter((s) => s.enabled);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const target = document.querySelector('#contact');
    if (target) {
      const y = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section section-alt services" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">False Ceiling Solutions</h2>
          <div className="section-divider" />
          <p className="section-description">
            We specialize in creating well-finished false ceiling spaces tailored to your
            requirements.
          </p>
        </div>

        <div className="services__grid">
          {enabledServices.map((service, index) => (
            <article
              key={service.id}
              className="services__card fade-in"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="services__card-image-wrapper">
                <img
                  src={serviceImages[service.id]}
                  alt={`${service.title} — SG False Ceiling Works`}
                  className="services__card-image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="services__card-image-overlay" />
                <span className="services__card-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="services__card-content">
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>
                <button type="button" className="services__card-link" onClick={scrollToContact}>
                  Enquire Now <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
