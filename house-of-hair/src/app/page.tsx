import Link from 'next/link';
import { services, testimonials } from '@/data/sitedata';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center bg-emerald-900 text-center px-4">
        {/* Decorative Overlay */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif text-gold-400">
            The Emerald House of Hair
          </h1>
          <p className="text-xl md:text-2xl text-cream font-light tracking-wide">
            Where Luxury Meets Artistry
          </p>
          <div className="pt-4">
            <Link 
              href="/contact" 
              className="bg-gold-400 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-white transition-all duration-300"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-emerald-900 mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 4).map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-emerald-900 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-serif font-bold text-emerald-900 mb-2">{service.title}</h3>
              <p className="text-gold-500 font-bold mb-3">{service.price}</p>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/services" className="text-emerald-900 underline hover:text-gold-500 font-semibold">
            View Full Menu &rarr;
          </Link>
        </div>
      </section>

      {/* PLACEHOLDER VISUAL SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-3 h-96">
        <div className="bg-gray-200 flex items-center justify-center text-gray-500 font-serif">
          [Salon Interior Image]
        </div>
        <div className="bg-emerald-800 flex items-center justify-center p-8 text-center">
          <div>
            <h3 className="text-3xl font-serif text-gold-400 mb-4">Visit Us</h3>
            <p className="text-cream mb-4">Experience the relaxation you deserve.</p>
          </div>
        </div>
        <div className="bg-gray-300 flex items-center justify-center text-gray-500 font-serif">
          [Styling Image]
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif text-emerald-900 mb-12">Client Love</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded shadow-sm">
                <p className="italic text-gray-600 mb-4">"{t.text}"</p>
                <p className="font-bold text-emerald-900">- {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-4 w-full">
        <h2 className="text-4xl font-serif text-center text-emerald-900 mb-12">Why Choose The Emerald House?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl text-gold-400 mb-4">✨</div>
            <h3 className="text-2xl font-serif text-emerald-900 mb-3">Expert Stylists</h3>
            <p className="text-gray-600">Our team of certified professionals brings decades of combined experience in cutting-edge techniques and timeless classics.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl text-gold-400 mb-4">🌿</div>
            <h3 className="text-2xl font-serif text-emerald-900 mb-3">Premium Products</h3>
            <p className="text-gray-600">We use only the finest, salon-grade products to ensure your hair looks and feels its absolute best.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl text-gold-400 mb-4">☕</div>
            <h3 className="text-2xl font-serif text-emerald-900 mb-3">Relaxing Atmosphere</h3>
            <p className="text-gray-600">Step into our sanctuary designed for tranquility, comfort, and personalized attention with every visit.</p>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="bg-emerald-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-emerald-900 mb-8">Special Offers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-gold-400">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">First Time Client</h3>
              <p className="text-gold-500 text-2xl font-bold mb-3">15% Off</p>
              <p className="text-gray-600">Mention this offer when booking your first appointment with us.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-gold-400">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Loyalty Program</h3>
              <p className="text-gold-500 text-2xl font-bold mb-3">Earn Rewards</p>
              <p className="text-gray-600">Every service earns points toward your next visit. Ask us for details!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}