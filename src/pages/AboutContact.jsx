import React, { useState } from 'react';
import Toast from '../components/Toast';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

const AboutContact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setToast({ message: 'Please fill out all fields', type: 'warning' });
      return;
    }

    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setToast({ message: 'Thank you! Your message was sent successfully. We will get back to you shortly.', type: 'success' });
      setName('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  const faqs = [
    {
      q: 'What is the cost of adopting a pet on PawHome?',
      a: 'PawHome is a listing platform and does not charge any application or adoption fees. However, individual partner shelters or rescuers may charge a small fee to cover microchipping, vaccination, or spaying/neutering expenses.',
    },
    {
      q: 'How long does the adoption review process take?',
      a: 'The review timeline depends entirely on the shelter that listed the pet. Typically, you will hear back within 3 to 7 business days. You can track the status of your application on your personal dashboard.',
    },
    {
      q: 'Can I listing a pet for adoption myself?',
      a: 'Only authorized animal shelters, rescuers, and administrators can register listings on PawHome to ensure animal safety and validation of health records.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fade-in-up">
      {/* Hero section */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">About PawHome</h1>
        <p className="text-gray-500 text-base leading-relaxed">
          We believe every animal deserves a warm bed, fresh food, and an abundance of affection. PawHome connects prospective pet parents with animal shelters, facilitating safe, organized, and transparent adoption processes.
        </p>
      </section>

      {/* Grid: About Mission and Image */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Our Core Mission</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Every year, millions of companion animals enter shelters worldwide. Our platform reduces friction in the adoption cycle by enabling modern searching, detailed healthcare transparency, and simple online application logging.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="p-1.5 bg-primary-100 text-primary-700 rounded-lg text-xs font-bold mt-0.5">1</span>
              <div>
                <h4 className="font-bold text-gray-800 text-sm">Transparency First</h4>
                <p className="text-gray-500 text-xs mt-0.5">We display full vaccine schedules, spay/neuter statuses, and behavioral logs.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="p-1.5 bg-primary-100 text-primary-700 rounded-lg text-xs font-bold mt-0.5">2</span>
              <div>
                <h4 className="font-bold text-gray-800 text-sm">Education Guided</h4>
                <p className="text-gray-500 text-xs mt-0.5">We provide free, verified care articles helping users handle diets and training.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=500"
            alt="Dogs playing together"
            className="rounded-3xl shadow-md aspect-[4/3] object-cover border border-gray-100 w-full max-w-md"
          />
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-8 bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-gray-800 text-sm">
                <HelpCircle className="h-4.5 w-4.5 text-primary-500 shrink-0" />
                <span>{faq.q}</span>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Contact Details */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start" id="contact">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Get In Touch</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Have questions about a specific pet or need support with your adoption application? Send us a message and our rescue coordinators will reply as soon as possible.
          </p>

          <div className="space-y-4 text-sm font-semibold">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-3 bg-white border border-gray-150 rounded-2xl text-primary-600">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-bold">Call Us</span>
                <span>+1 (800) 555-PAWS</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-3 bg-white border border-gray-150 rounded-2xl text-primary-600">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-bold">Email Us</span>
                <span>info@pawhome.com</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-3 bg-white border border-gray-150 rounded-2xl text-primary-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-bold">Visit Headquarters</span>
                <span>123 Rescue Way, Suite 400</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Send Us a Message</h3>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="contact-name" className="text-xs font-bold text-gray-500">Your Name</label>
              <input
                type="text"
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
                placeholder="e.g. Jane Smith"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-email" className="text-xs font-bold text-gray-500">Your Email Address</label>
              <input
                type="email"
                id="contact-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
                placeholder="e.g. janesmith@gmail.com"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-message" className="text-xs font-bold text-gray-500">Message Description</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50 resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-2xl transition disabled:opacity-50 text-sm shadow-sm"
              id="btn-send-contact"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />
    </div>
  );
};

export default AboutContact;
