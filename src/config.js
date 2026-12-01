// ============================================
// SG FALSE CEILING WORKS – SITE CONFIGURATION
// ============================================
// Update this file to change business details,
// contact info, services, and project gallery.
// ============================================

export const BUSINESS = {
  name: 'SG False Ceiling Works',
  shortName: 'SG',
  tagline: 'Transforming Spaces, One Ceiling at a Time.',
  founder: 'Snehan',
  location: 'Coimbatore, Tamil Nadu, India',
  serviceArea: 'Coimbatore and all over Tamil Nadu',
  copyright: `© ${new Date().getFullYear()} SG False Ceiling Works. All Rights Reserved.`,
};

export const CONTACT = {
  // Replace with actual phone number when available
  phone: '+91 8098011303',
  // Replace with actual WhatsApp number (with country code, no spaces)
  whatsapp: '918098011303',
  whatsappMessage:
    'Hi SG False Ceiling Works! I visited your website and would like to enquire about false ceiling work. Could you please share more details?',
  email: '', // Add email when available
  // Social media placeholders
  instagram: '#', // Replace with actual Instagram URL
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

// Services Configuration
// Set `enabled: true` only for confirmed services
export const SERVICES = [
  {
    id: 'residential',
    title: 'Residential False Ceiling',
    description:
      'False ceiling solutions designed to enhance living rooms, bedrooms and other residential spaces.',
    enabled: true,
  },
  {
    id: 'commercial',
    title: 'Commercial False Ceiling',
    description:
      'Functional and elegant false ceiling solutions for offices, shops and commercial spaces.',
    enabled: true,
  },
  {
    id: 'gypsum',
    title: 'Gypsum False Ceiling',
    description:
      'Durable and smooth gypsum board false ceiling installations with seamless finishing.',
    enabled: false, // Enable after confirming this service is offered
  },
  {
    id: 'pvc',
    title: 'PVC False Ceiling',
    description:
      'Lightweight and moisture-resistant PVC false ceiling panels for practical ceiling solutions.',
    enabled: false, // Enable after confirming this service is offered
  },
  {
    id: 'cove-lighting',
    title: 'Cove Lighting Ceiling',
    description:
      'False ceiling designs with integrated cove lighting for ambient illumination.',
    enabled: false, // Enable after confirming this service is offered
  },
];

// Project Gallery
// Replace placeholder images with actual project photos
// Each project should have: id, title, category, image (URL or import path)
export const PROJECTS = [
  {
    id: 1,
    title: 'Modern Living Room Ceiling',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    placeholder: true, // Remove when replaced with actual photo
  },
  {
    id: 2,
    title: 'Office Space Ceiling Design',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    placeholder: true,
  },
  {
    id: 3,
    title: 'Elegant Bedroom Ceiling',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    placeholder: true,
  },
  {
    id: 4,
    title: 'Commercial Hall Ceiling',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    placeholder: true,
  },
  {
    id: 5,
    title: 'Contemporary Home Ceiling',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    placeholder: true,
  },
  {
    id: 6,
    title: 'Retail Store Ceiling',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80',
    placeholder: true,
  },
];

export const LOCATIONS = [
  'Coimbatore',
  'Chennai',
  'Madurai',
  'Tiruppur',
  'Erode',
  'Salem',
  'Trichy',
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Enquiry',
    description: 'Customers contact us and share their requirements.',
  },
  {
    step: '02',
    title: 'Discussion & Site Details',
    description: 'Understand the space, requirements and project details.',
  },
  {
    step: '03',
    title: 'Planning & Quotation',
    description: 'Discuss the suitable work and provide a quotation.',
  },
  {
    step: '04',
    title: 'Execution',
    description: 'Proceed with the agreed false ceiling work.',
  },
];
