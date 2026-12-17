'use client';

import { Mail, Phone, MapPin, Send, Globe, Heart, Shield, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setStatus('idle'), 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: [
        'buildwithlucasngo@outlook.com',
        'partnerships@buildwithlucas.org',
        'volunteer@buildwithlucas.org',
      ],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: [
        '+34 900 123 456 (Spain HQ)',
        '+1 (555) 123-4567 (US Office)',
        'Available Mon-Fri, 9AM-6PM CET',
      ],
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: [
        'Calle de la Paz 42, 28012 Madrid, Spain',
        '123 Mission Street, San Francisco, CA 94105, USA',
        'Nairobi Office: Westlands, Nairobi, Kenya',
      ],
    },
  ];

  const faq = [
    {
      q: 'How can I donate?',
      a: 'Visit our Donate page to make a one-time or monthly donation via Stripe or cryptocurrency. All donations are tax-deductible in most jurisdictions.',
    },
    {
      q: 'Can I volunteer internationally?',
      a: 'Yes! We have volunteer opportunities across Africa, Europe, and Asia. Fill out our volunteer application and our team will match you with a suitable project.',
    },
    {
      q: 'How is my donation used?',
      a: '94% of donations go directly to programs. We maintain full transparency with annual audited financial reports available on our Transparency page.',
    },
    {
      q: 'Do you accept in-kind donations?',
      a: 'We accept medical supplies, educational materials, and construction equipment. Contact our partnerships team at partnerships@buildwithlucas.org to arrange.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      {/* Azino-Style Top Bar */}
      <section className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <a href="mailto:buildwithlucasngo@outlook.com" className="flex items-center gap-2 text-deep-navy hover:text-royal-blue transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">buildwithlucasngo@outlook.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute -top-60 -left-60 w-96 h-96 bg-royal-blue/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <a href="/" className="flex items-center gap-2 text-gold hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Home
            </a>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-8 inline-block">
              <span className="text-deep-navy">Contact</span>{' '}
              <span className="text-gold">Us</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Have questions? Want to partner with us? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-20 z-10 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 h-full shadow-soft border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm font-medium text-gold">{info.title}</span>
                </div>
                <div className="space-y-2">
                  {info.details.map((detail, j) => (
                    <p key={j} className="text-slate-600 leading-relaxed">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ Split */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100">
                <h2 className="text-3xl font-bold text-deep-navy mb-2">Send us a Message</h2>
                <p className="text-slate-600 mb-8">We'll get back to you within 24 hours.</p>

                {status === 'success' ? (
                  <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg mb-6">
                    <p className="font-medium">Thank you! Your message has been sent successfully.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-deep-navy mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-deep-navy mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-deep-navy mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                      >
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="donation">Donation Support</option>
                        <option value="volunteer">Volunteer Opportunities</option>
                        <option value="partnership">Partnership & Collaboration</option>
                        <option value="media">Media & Press</option>
                        <option value="careers">Careers</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-deep-navy mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-4 px-8 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {status === 'submitting' ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100 h-full">
                <h2 className="text-3xl font-bold text-deep-navy mb-2">Frequently Asked</h2>
                <p className="text-slate-600 mb-8">Quick answers to common questions</p>

                <div className="space-y-4">
                  {faq.map((item, i) => (
                    <motion.div
                      key={item.q}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      <details className="group bg-light-section rounded-xl p-6">
                        <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-deep-navy">
                          {item.q}
                          <span className="text-gold transition-transform group-open:rotate-180">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </summary>
                        <div className="mt-4 text-slate-600 leading-relaxed">{item.a}</div>
                      </details>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Banner */}
      <section className="py-24 bg-gradient-to-br from-deep-navy via-royal-blue to-gold text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Compassion First</h3>
              <p className="text-white/80">Every decision starts with empathy for those we serve</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Total Transparency</h3>
              <p className="text-white/80">94% of funds go directly to programs, fully audited annually</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Global Reach</h3>
              <p className="text-white/80">Active in 25 countries across Africa, Europe, and Asia</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}