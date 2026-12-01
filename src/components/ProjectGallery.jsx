import { useState, useEffect, useRef, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, Keyboard, A11y } from 'swiper/modules';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './ProjectGallery.css';

// Dynamically load all valid project photographs from src/assets/images/
const imageModules = import.meta.glob(
  '../assets/images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' }
);

const GALLERY_IMAGES = Object.entries(imageModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true, sensitivity: 'base' })
  )
  .map(([path, url], idx) => {
    const fileName = path.split('/').pop() || `project-${idx + 1}`;
    const numberLabel = String(idx + 1).padStart(2, '0');
    return {
      id: fileName,
      src: url,
      number: numberLabel,
      label: `Project ${numberLabel}`,
      alt: `SG False Ceiling Works — Completed project photograph ${numberLabel}`,
    };
  });

const TOTAL_COUNT = String(GALLERY_IMAGES.length).padStart(2, '0');

const ProjectGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const touchStartX = useRef(null);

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
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (lightbox.open) {
      document.body.style.overflow = 'hidden';
      swiper?.autoplay?.stop();
      swiper?.keyboard?.disable();
    } else {
      document.body.style.overflow = '';
      swiper?.autoplay?.start();
      swiper?.keyboard?.enable();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightbox.open]);

  const openLightbox = (index) => {
    if (GALLERY_IMAGES.length === 0) return;
    setLightbox({ open: true, index });
  };

  const closeLightbox = useCallback(() => {
    setLightbox({ open: false, index: 0 });
  }, []);

  const navigateLightbox = useCallback((direction) => {
    if (GALLERY_IMAGES.length === 0) return;
    setLightbox((prev) => {
      let newIndex = prev.index + direction;
      if (newIndex < 0) newIndex = GALLERY_IMAGES.length - 1;
      if (newIndex >= GALLERY_IMAGES.length) newIndex = 0;
      return { ...prev, index: newIndex };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightbox.open) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.open, closeLightbox, navigateLightbox]);

  const handleCardKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(index);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (endX !== null) {
      const diff = touchStartX.current - endX;
      if (Math.abs(diff) > 45) {
        navigateLightbox(diff > 0 ? 1 : -1);
      }
    }
    touchStartX.current = null;
  };

  const activeLightboxImage = GALLERY_IMAGES[lightbox.index];
  const currentSlideLabel = String(activeIndex + 1).padStart(2, '0');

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
      </div>

      <div className="projects__carousel-container fade-in">
        <div className="projects__carousel-stage">
          <Swiper
            modules={[Autoplay, Navigation, Pagination, Keyboard, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            loop={GALLERY_IMAGES.length > 3}
            centeredSlides={true}
            grabCursor={true}
            speed={750}
            watchSlidesProgress={true}
            preventClicks={true}
            preventClicksPropagation={true}
            threshold={6}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            navigation={{
              prevEl: '#projects .projects__nav--prev',
              nextEl: '#projects .projects__nav--next',
            }}
            pagination={{
              el: '#projects .projects__pagination',
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 5,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.85,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 2.45,
                spaceBetween: 28,
              },
            }}
            className="projects__swiper"
            aria-label="False ceiling project photographs carousel"
          >
            {GALLERY_IMAGES.map((item, index) => (
              <SwiperSlide key={item.id} className="projects__slide">
                <figure
                  className="projects__slide-card"
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${item.label} in full view`}
                  onClick={() => openLightbox(index)}
                  onKeyDown={(e) => handleCardKeyDown(e, index)}
                >
                  <div className="projects__slide-media">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="projects__slide-image"
                      loading={
                        index < 4 || index >= GALLERY_IMAGES.length - 3
                          ? 'eager'
                          : 'lazy'
                      }
                      decoding="async"
                    />
                    <div className="projects__slide-overlay">
                      <div className="projects__slide-info">
                        <span className="projects__slide-number">
                          {item.number} / {TOTAL_COUNT}
                        </span>
                        <span className="projects__slide-title">{item.label}</span>
                      </div>
                      <span className="projects__slide-zoom" aria-hidden="true">
                        <ZoomIn size={18} />
                      </span>
                    </div>
                  </div>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="projects__controls">
          <button
            type="button"
            className="projects__nav projects__nav--prev"
            aria-label="Previous project photograph"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="projects__controls-center">
            <div className="projects__pagination" />
            <div className="projects__counter-row">
              <span className="projects__counter">
                {currentSlideLabel} / {TOTAL_COUNT}
              </span>
              <span className="projects__hint">Click any photo to enlarge</span>
            </div>
          </div>

          <button
            type="button"
            className="projects__nav projects__nav--next"
            aria-label="Next project photograph"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {lightbox.open && activeLightboxImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxImage.label} full view`}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="lightbox__topbar" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox__counter">
              {activeLightboxImage.number} / {TOTAL_COUNT}
            </span>
            <button
              type="button"
              className="lightbox__close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
          </div>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(-1);
            }}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={30} />
          </button>

          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeLightboxImage.src}
              alt={activeLightboxImage.alt}
              className="lightbox__image"
            />
            <div className="lightbox__caption">
              <h3>{activeLightboxImage.label}</h3>
              <span>SG False Ceiling Works</span>
            </div>
          </div>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(1);
            }}
            aria-label="Next photograph"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;
