import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT } from '../config';

const WhatsAppButton = () => {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
    CONTACT.whatsappMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with SG False Ceiling Works on WhatsApp"
    >
      <FaWhatsapp className="whatsapp-fab__icon" size={30} aria-hidden="true" />
      <span className="whatsapp-fab__tooltip" role="tooltip">
        Hi! Need help with false ceiling work? Chat with us.
      </span>
    </a>
  );
};

export default WhatsAppButton;
