import { useState, useEffect, useRef } from 'react';
import { Send, User, Phone, MapPin, Building2, MessageSquare } from 'lucide-react';
import { BUSINESS, CONTACT } from '../config';

const Contact = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    propertyType: 'Residential',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^[+]?[\d\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.location.trim()) newErrors.location = 'Please enter project location';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);

    // NOTE: No backend is configured yet.
    // This simulates a form submission acknowledgement.
    // Replace this with actual form service integration (e.g., Formspree, EmailJS, or a custom API).
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        location: '',
        propertyType: 'Residential',
        message: '',
      });
    }, 1000);
  };

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Transform Your Ceiling</h2>
          <div className="section-divider" />
          <p className="section-description">
            Planning a new false ceiling? Get in touch with SG False Ceiling Works to
            discuss your requirements.
          </p>
        </div>

        <div className="contact__grid">
          {/* Contact Info */}
          <div className="contact__info fade-in">
            <div className="contact__info-card">
              <h3 className="contact__info-title">Contact Information</h3>

              <div className="contact__info-item">
                <User size={18} strokeWidth={1.5} />
                <div>
                  <span className="contact__info-label">Founder</span>
                  <span className="contact__info-value">{BUSINESS.founder}</span>
                </div>
              </div>

              <div className="contact__info-item">
                <MapPin size={18} strokeWidth={1.5} />
                <div>
                  <span className="contact__info-label">Location</span>
                  <span className="contact__info-value">Coimbatore, Tamil Nadu</span>
                </div>
              </div>

              <div className="contact__info-item">
                <Building2 size={18} strokeWidth={1.5} />
                <div>
                  <span className="contact__info-label">Service Area</span>
                  <span className="contact__info-value">All over Tamil Nadu</span>
                </div>
              </div>

              <div className="contact__info-item">
                <Phone size={18} strokeWidth={1.5} />
                <div>
                  <span className="contact__info-label">Phone</span>
                  <span className="contact__info-value">{CONTACT.phone}</span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary contact__whatsapp-btn"
              >
                <MessageSquare size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact__form-wrapper fade-in">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">✓</div>
                <h3>Thank You!</h3>
                <p>
                  Your enquiry has been recorded. Please note that no backend service is
                  configured yet — to complete the integration, connect a form service
                  (such as Formspree, EmailJS, or a custom API).
                </p>
                <button
                  className="btn btn-gold-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="name" className="contact__label">
                    Full Name <span className="contact__required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="phone" className="contact__label">
                    Phone Number <span className="contact__required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={`contact__input ${errors.phone ? 'contact__input--error' : ''}`}
                  />
                  {errors.phone && <span className="contact__error">{errors.phone}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="location" className="contact__label">
                    Project Location <span className="contact__required">*</span>
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City or area"
                    className={`contact__input ${errors.location ? 'contact__input--error' : ''}`}
                  />
                  {errors.location && <span className="contact__error">{errors.location}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="propertyType" className="contact__label">
                    Property Type
                  </label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="contact__input contact__select"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>

                <div className="contact__field contact__field--full">
                  <label htmlFor="message" className="contact__label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements..."
                    rows="4"
                    className="contact__input contact__textarea"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  {!submitting && <Send size={16} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
