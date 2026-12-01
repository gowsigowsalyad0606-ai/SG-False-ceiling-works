import { useEffect, useRef } from 'react';
import { Eye, Hammer, Sparkles, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: Eye,
    title: 'Attention to Detail',
    description: 'Every ceiling is finished with precision and care for a flawless result.',
  },
  {
    icon: Hammer,
    title: 'Quality Workmanship',
    description: 'We use proper techniques and quality materials for lasting results.',
  },
  {
    icon: Sparkles,
    title: 'Clean & Professional Finishing',
    description: 'Our work is known for neat, clean and professional finishing.',
  },
  {
    icon: MapPin,
    title: 'Service Across Tamil Nadu',
    description: 'Based in Coimbatore, available for projects all across Tamil Nadu.',
  },
];

const WhyChooseUs = () => {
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
    <section className="section section-alt why-choose" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Why Us</span>
          <h2 className="section-title">Why Choose SG False Ceiling Works?</h2>
          <div className="section-divider" />
        </div>

        <div className="why-choose__grid">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={reason.title}
                className="why-choose__item fade-in"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="why-choose__icon-wrapper">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <h3 className="why-choose__item-title">{reason.title}</h3>
                <p className="why-choose__item-desc">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
