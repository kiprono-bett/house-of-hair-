import Link from 'next/link';
import { services } from '@/data/sitedata';

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* HERO SECTION */}
      <section className="bg-emerald-900 text-cream py-16 px-4 text-center">
        <h1 className="text-5xl font-serif text-gold-400 mb-4">Our Service Menu</h1>
        <p className="max-w-2xl mx-auto text-lg">
          All services include a consultation to ensure we achieve your desired look while maintaining the health of your hair. Let's find the perfect service for you.
        </p>
      </section>

      {/* SERVICES LIST */}
      <section className="max-w-4xl mx-auto px-4 w-full">
        <div className="space-y-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-lg shadow-md border-l-4 border-emerald-900 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-bold text-emerald-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{service.description}</p>
                </div>
                <div className="text-gold-500 font-bold text-2xl mt-4 md:mt-0 md:ml-8 whitespace-nowrap">
                  {service.price}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE DETAILS */}
      <section className="bg-cream py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif text-emerald-900 mb-8 text-center">Service Details & Tips</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Color Services</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Our color specialists use premium products to achieve vibrant, long-lasting results. We recommend a touch-up every 4-6 weeks depending on your color choice.</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Cutting & Styling</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Each cut is personalized to your face shape and hair type. Our stylists stay current with trends while respecting your preferences.</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Treatments</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Deep conditioning and keratin treatments repair damage and improve texture. Perfect for all hair types, especially after color services.</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Special Occasions</h3>
              <p className="text-gray-600 text-sm leading-relaxed">We offer bridal styling, event preparation, and party looks. Book early and consider a trial session beforehand.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-900 text-cream py-12 px-4 text-center">
        <h2 className="text-3xl font-serif mb-4">Ready to Transform Your Look?</h2>
        <p className="mb-6 max-w-2xl mx-auto">Book your appointment today and experience the luxury that awaits you at The Emerald House.</p>
        <Link href="/contact" className="bg-gold-400 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-white transition-all duration-300 inline-block">
          Book Now
        </Link>
      </section>
    </div>
  );
}