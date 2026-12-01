import { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { PROJECTS } from '../config';

const categories = ['All Projects', 'Residential', 'Commercial'];

const ProjectGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const sectionRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightbox.open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightbox.open]);

  const openLightbox = (index) => {
    setLightbox({ open: true, index });
  };

  const closeLightbox = () => {
    setLightbox({ open: false, index: 0 });
  };

  const navigate = useCallback(
    (direction) => {
      setLightbox((prev) => {
        let newIndex = prev.index + direction;
        if (newIndex < 0) newIndex = filteredProjects.length - 1;
        if (newIndex >= filteredProjects.length) newIndex = 0;
        return { ...prev, index: newIndex };
      });
    },
    [filteredProjects.length]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightbox.open) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.open, navigate]);

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Our Recent Projects</h2>
          <div className="section-divider" />
          <p className="section-description">
            Browse through our recent false ceiling projects for homes and commercial spaces.
          </p>
        </div>

        <div className="projects__filters fade-in">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`projects__filter-btn ${activeCategory === cat ? 'projects__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects__grid fade-in">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`projects__item ${index === 0 ? 'projects__item--large' : ''}`}
              onClick={() => openLightbox(index)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="projects__item-image"
                loading="lazy"
              />
              <div className="projects__item-overlay">
                <div className="projects__item-info">
                  <span className="projects__item-category">{project.category}</span>
                  <h3 className="projects__item-title">{project.title}</h3>
                  {project.placeholder && (
                    <span className="projects__item-placeholder">Sample Image</span>
                  )}
                </div>
                <div className="projects__item-zoom">
                  <ZoomIn size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox.open && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Close lightbox">
            <X size={24} />
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredProjects[lightbox.index]?.image}
              alt={filteredProjects[lightbox.index]?.title}
              className="lightbox__image"
            />
            <div className="lightbox__caption">
              <h3>{filteredProjects[lightbox.index]?.title}</h3>
              <span>{filteredProjects[lightbox.index]?.category}</span>
            </div>
          </div>
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;
