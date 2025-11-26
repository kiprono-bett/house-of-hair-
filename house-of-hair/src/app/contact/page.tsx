'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate network request
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* HERO SECTION */}
      <section className="bg-emerald-900 text-cream py-12 px-4 text-center">
        <h1 className="text-4xl font-serif text-gold-400 mb-4">Get In Touch</h1>
        <p className="max-w-2xl mx-auto">We'd love to hear from you. Book your appointment or send us a message today.</p>
      </section>

      {/* CONTACT INFO & FORM */}
      <div className="max-w-6xl mx-auto px-4 w-full grid md:grid-cols-3 gap-8">
        {/* CONTACT INFO */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-8 sticky top-20">
            <h2 className="text-2xl font-serif text-emerald-900 mb-6">Contact Info</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-emerald-900 mb-2">📍 Location</h3>
                <p className="text-gray-600 text-sm">123 Luxury Lane, Stylist City, SC 29000</p>
              </div>

              <div>
                <h3 className="font-bold text-emerald-900 mb-2">📞 Phone</h3>
                <a href="tel:(555)123-4567" className="text-gold-500 font-semibold hover:text-gold-600">(555) 123-4567</a>
              </div>

              <div>
                <h3 className="font-bold text-emerald-900 mb-2">✉️ Email</h3>
                <a href="mailto:bookings@emeraldhair.com" className="text-gold-500 font-semibold hover:text-gold-600">bookings@emeraldhair.com</a>
              </div>

              <div>
                <h3 className="font-bold text-emerald-900 mb-2">🕐 Hours</h3>
                <div className="text-gray-600 text-sm space-y-1">
                  <p>Mon - Fri: 9am - 7pm</p>
                  <p>Saturday: 10am - 5pm</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-emerald-900 mb-2">🌐 Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-gold-500 hover:text-gold-600">Instagram</a>
                  <a href="#" className="text-gold-500 hover:text-gold-600">Facebook</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="md:col-span-2">
          <div className="bg-white p-8 shadow-lg rounded-lg border border-gray-100">
            {status === 'success' ? (
              <div className="text-center py-12">
                <h3 className="text-2xl text-emerald-900 font-serif mb-2">Thank you!</h3>
                <p>We have received your request and will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-gold-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input required type="email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-gold-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Interested In</label>
                  <select className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-gold-400">
                    <option>Haircut</option>
                    <option>Color / Highlights</option>
                    <option>Treatment</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message / Preferred Date</label>
                  <textarea rows={4} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-gold-400"></textarea>
                </div>
                <button 
                  disabled={status === 'sending'}
                  type="submit" 
                  className="w-full bg-emerald-900 text-white py-3 rounded font-bold hover:bg-emerald-800 transition-colors disabled:opacity-50"
                >
                  {status === 'sending' ? 'Sending...' : 'Request Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* SALON POLICY */}
      <section className="bg-cream py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif text-emerald-900 mb-8 text-center">Important Information</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-emerald-900 mb-3">✂️ Salon Policy</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Please allow 24 hours notice for cancellations. A deposit may be required for extensive color services. Walk-ins welcome based on availability.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-emerald-900 mb-3">💇 First Time Clients</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                First-time clients receive 15% off their service. Please arrive 10 minutes early to allow time for consultation and intake.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-emerald-900 mb-3">💳 Payment Methods</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We accept cash, credit cards, and digital payments. Deposits for large services are non-refundable but transferable.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-emerald-900 mb-3">📅 Booking Tips</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Book in advance for best availability. For color services, we recommend scheduling on Mondays or Tuesdays for optimal results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-900 text-cream py-12 px-4 text-center">
        <h2 className="text-3xl font-serif mb-4">Can't Wait to See You!</h2>
        <p className="mb-6 max-w-2xl mx-auto">Join our growing family of satisfied clients at The Emerald House. Your next transformation is just a call or message away.</p>
        <Link href="/services" className="bg-gold-400 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-white transition-all duration-300 inline-block">
          View Services
        </Link>
      </section>
    </div>
  );
}