import { MessageCircle } from 'lucide-react';
import { CONTACT } from '../config';

const WhatsAppButton = () => {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={26} />
      <span className="whatsapp-fab__tooltip">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
