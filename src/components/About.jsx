import { useEffect, useRef } from 'react';

const About = () => {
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
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          <div className="about__image-wrapper fade-in">
            <div className="about__image-frame">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80"
                alt="Premium false ceiling interior"
                className="about__image"
                loading="lazy"
              />
            </div>
            <div className="about__image-accent" />
          </div>
          <div className="about__content fade-in">
            <span className="section-label">About Us</span>
            <h2 className="section-title about__title">
              Crafting Beautiful Spaces from Above
            </h2>
            <div className="about__divider" />
            <p className="about__text">
              SG False Ceiling Works is a Coimbatore-based false ceiling service business
              founded by Snehan. We focus on creating clean, elegant and well-finished
              ceiling spaces for residential and commercial properties.
            </p>
            <p className="about__text">
              With attention to detail and a commitment to quality workmanship, we aim to
              transform ordinary ceilings into beautiful spaces.
            </p>
            <p className="about__text">
              We proudly serve customers in Coimbatore and across Tamil Nadu.
            </p>
            <div className="about__meta">
              <div className="about__meta-item">
                <span className="about__meta-label">Founded by</span>
                <span className="about__meta-value">Snehan</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Based in</span>
                <span className="about__meta-value">Coimbatore, TN</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Service Area</span>
                <span className="about__meta-value">All over Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
