import { Service, Testimonial, SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: "The Emerald House of Hair",
  description: "Experience luxury hair care and styling in an elegant atmosphere.",
  phone: "(555) 123-4567",
  email: "bookings@emeraldhair.com",
  address: "123 Luxury Lane, Stylist City, SC 29000",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  }
};

export const services: Service[] = [
  {
    id: 1,
    title: "Signature Cut & Style",
    price: "$85+",
    description: "A customized haircut designed to enhance your facial features, including a luxury wash and blowout."
  },
  {
    id: 2,
    title: "Balayage & Highlights",
    price: "$180+",
    description: "Hand-painted highlights for a natural, sun-kissed look that grows out seamlessly."
  },
  {
    id: 3,
    title: "Keratin Treatment",
    price: "$250+",
    description: "Smooth frizz and reduce styling time with our premium keratin smoothing therapy."
  },
  {
    id: 4,
    title: "Bridal Styling",
    price: "Consultation",
    description: "Elegant up-dos and styling for your special day. Trial session recommended."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Regular Client",
    text: "The atmosphere at Emerald House of Hair is unmatched. I left feeling like a completely new person!"
  },
  {
    id: 2,
    name: "Michael Ross",
    role: "Client",
    text: "Best haircut I've had in years. The attention to detail is incredible."
  }
];