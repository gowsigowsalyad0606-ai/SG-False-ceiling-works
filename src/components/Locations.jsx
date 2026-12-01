import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { LOCATIONS } from '../config';

const Locations = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-alt locations" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Service Area</span>
          <h2 className="section-title">Serving Across Tamil Nadu</h2>
          <div className="section-divider" />
          <p className="section-description">
            Based in Coimbatore, SG False Ceiling Works is available for false ceiling
            projects across Tamil Nadu.
          </p>
        </div>

        <div className="locations__grid fade-in">
          {LOCATIONS.map((location) => (
            <div key={location} className="locations__item">
              <MapPin size={18} strokeWidth={1.5} />
              <span className="locations__name">{location}</span>
            </div>
          ))}
          <div className="locations__item locations__item--more">
            <MapPin size={18} strokeWidth={1.5} />
            <span className="locations__name">Other locations across Tamil Nadu</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
