import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../config';

const serviceImages = {
  residential:
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  commercial:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  gypsum:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  pvc:
    'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=600&q=80',
  'cove-lighting':
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80',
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
          }
        });
      },
      { threshold: 0.1 }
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
            <div
              key={service.id}
              className="services__card fade-in"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="services__card-image-wrapper">
                <img
                  src={serviceImages[service.id]}
                  alt={service.title}
                  className="services__card-image"
                  loading="lazy"
                />
                <div className="services__card-image-overlay" />
              </div>
              <div className="services__card-content">
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>
                <button className="services__card-link" onClick={scrollToContact}>
                  Enquire Now <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
