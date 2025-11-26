export interface Service {
  id: number;
  title: string;
  price: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  socials: {
    instagram: string;
    facebook: string;
  };
}