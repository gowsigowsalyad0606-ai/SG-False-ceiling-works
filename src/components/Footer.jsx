import { Camera, MapPin, MessageSquare } from 'lucide-react';
import { BUSINESS, CONTACT, NAV_LINKS, SERVICES } from '../config';

const Footer = () => {
  const enabledServices = SERVICES.filter((s) => s.enabled);
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const y = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">SG</span>
              <span className="footer__logo-text">FALSE CEILING WORKS</span>
            </div>
            <p className="footer__tagline">{BUSINESS.tagline}</p>
            <div className="footer__social">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="WhatsApp"
              >
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__section">
            <h4 className="footer__section-title">Quick Links</h4>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer__link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Services */}
          <div className="footer__section">
            <h4 className="footer__section-title">Services</h4>
            {enabledServices.map((service) => (
              <a
                key={service.id}
                href="#services"
                className="footer__link"
                onClick={(e) => handleNavClick(e, '#services')}
              >
                {service.title}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer__section">
            <h4 className="footer__section-title">Contact</h4>
            <div className="footer__contact-item">
              <MapPin size={14} />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
            <div className="footer__contact-item">
              <MessageSquare size={14} />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{BUSINESS.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
