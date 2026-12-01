import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../config';

const WorkProcess = () => {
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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="section process" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Our Process</span>
          <h2 className="section-title">How We Work</h2>
          <div className="section-divider" />
          <p className="section-description">
            A simple and transparent process from enquiry to completion.
          </p>
        </div>

        <div className="process__timeline fade-in">
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.step} className="process__step">
              <div className="process__step-number">{step.step}</div>
              <div className="process__step-connector">
                <div className="process__step-dot" />
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="process__step-line" />
                )}
              </div>
              <div className="process__step-content">
                <h3 className="process__step-title">{step.title}</h3>
                <p className="process__step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
