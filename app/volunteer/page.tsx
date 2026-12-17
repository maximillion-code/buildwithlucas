'use client';

import { ArrowLeft, Heart, Users, Award, BookOpen, Stethoscope, Home, Sprout, Mail, Phone, Globe, Send, Check, Shield, Star, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function VolunteerPage() {
  const [activeTab, setActiveTab] = useState<'why' | 'opportunities' | 'apply'>('why');

  const opportunities = [
    {
      icon: BookOpen,
      title: 'Teaching & Education',
      description: 'Teach children, mentor youth, and support literacy programs in schools across Africa, Europe, and Asia.',
      locations: ['Kenya', 'Nigeria', 'India', 'Spain'],
      duration: '3-12 months',
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Support',
      description: 'Assist medical professionals, conduct health screenings, and support vaccination campaigns in underserved communities.',
      locations: ['Kenya', 'Nigeria', 'Romania'],
      duration: '2-6 months',
    },
    {
      icon: Home,
      title: 'Construction & Infrastructure',
      description: 'Build schools, wells, community centers, and install solar systems in remote villages.',
      locations: ['Nigeria', 'Uganda', 'Tanzania', 'India'],
      duration: '1-6 months',
    },
    {
      icon: Heart,
      title: "Women's Empowerment",
      description: 'Lead workshops on entrepreneurship, financial literacy, and leadership for women and girls.',
      locations: ['Spain', 'Kenya', 'India', 'Brazil'],
      duration: '2-8 months',
    },
    {
      icon: Users,
      title: 'Community Development',
      description: 'Work with local leaders on sustainable agriculture, microfinance, and vocational training programs.',
      locations: ['Kenya', 'Nigeria', 'Spain', 'Romania'],
      duration: '3-12 months',
    },
    {
      icon: Sprout,
      title: 'Environmental Projects',
      description: 'Support reforestation, sustainable farming, and renewable energy projects for climate resilience.',
      locations: ['Spain', 'Kenya', 'India'],
      duration: '2-6 months',
    },
  ];

  const faq = [
    {
      q: 'Do I need previous experience?',
      a: 'Not necessarily. We value passion and commitment above all. Some specialized roles (medical, engineering) require relevant qualifications, but many positions provide training.',
    },
    {
      q: 'Are there costs involved?',
      a: 'Volunteers cover their travel, visas, and insurance. We provide accommodation and meals during your placement. Some grants and scholarships are available for long-term placements.',
    },
    {
      q: 'Can I volunteer remotely?',
      a: 'Yes! We offer remote opportunities in tutoring, translation, research, digital marketing, and grant writing. Perfect for those unable to travel.',
    },
    {
      q: 'What support do you provide?',
      a: 'Pre-departure orientation, in-country support, 24/7 emergency contact, accommodation, meals, local transport for work, and a certificate of completion.',
    },
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    role: '',
    availability: '',
    skills: '',
    motivation: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setStatus('success');
    setFormData({ name: '', email: '', phone: '', country: '', role: '', availability: '', skills: '', motivation: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      {/* Azino-Style Top Bar */}
      <section className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <a href="mailto:volunteer@buildwithlucas.org" className="flex items-center gap-2 text-deep-navy hover:text-royal-blue transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">volunteer@buildwithlucas.org</span>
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
              <span className="text-deep-navy">Volunteer</span>{' '}
              <span className="text-gold">With Us</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Join 15,000+ volunteers making real impact across 25 countries. Your skills, your time, their future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats Cards */}
      <section className="relative -mt-20 z-10 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-gradient-to-br from-humanitarian-green to-teal-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium opacity-90">Global Family</span>
              </div>
              <div className="text-3xl font-bold">15K+</div>
              <div className="text-white/80 text-sm">Active Volunteers</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium opacity-90">Countries</span>
              </div>
              <div className="text-3xl font-bold">25</div>
              <div className="text-white/80 text-sm">Active Nations</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium opacity-90">Projects</span>
              </div>
              <div className="text-3xl font-bold">500+</div>
              <div className="text-white/80 text-sm">Completed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium opacity-90">Impact</span>
              </div>
              <div className="text-3xl font-bold">2.5M+</div>
              <div className="text-white/80 text-sm">Lives Touched</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap justify-center gap-4 bg-white rounded-xl p-2 shadow-soft border border-gray-100 w-fit mx-auto">
              {[
                { id: 'why', label: 'Why Volunteer', icon: Heart },
                { id: 'opportunities', label: 'Opportunities', icon: Award },
                { id: 'apply', label: 'Apply Now', icon: Send },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all font-medium ${
                    activeTab === tab.id
                      ? 'bg-gold text-white shadow-lg'
                      : 'text-slate-600 hover:text-deep-navy'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Why Volunteer */}
          {activeTab === 'why' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-6xl mx-auto"
            >
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-4xl font-bold text-deep-navy mb-6">Why Volunteer With Us?</h2>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    We're not just an organization—we're a global movement of people who believe that small actions create massive change.
                  </p>

                  <div className="space-y-6">
                    <div className="flex gap-4 p-6 bg-white rounded-xl shadow-soft border border-gray-100">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Heart className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-deep-navy mb-2">Direct Impact</h3>
                        <p className="text-slate-600">Your work directly serves communities. 94% of all resources reach the people who need them most.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-6 bg-white rounded-xl shadow-soft border border-gray-100">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Award className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-deep-navy mb-2">Professional Growth</h3>
                        <p className="text-slate-600">Gain hands-on experience in international development, project management, and cross-cultural communication.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-6 bg-white rounded-xl shadow-soft border border-gray-100">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Globe className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-deep-navy mb-2">Global Perspective</h3>
                        <p className="text-slate-600">Live and work alongside local communities in Africa, Europe, and Asia. Experience cultures most never see.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-6 bg-white rounded-xl shadow-soft border border-gray-100">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-deep-navy mb-2">Lifelong Community</h3>
                        <p className="text-slate-600">Join a network of 15,000+ alumni worldwide. Friendships and professional connections that last a lifetime.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lift">
                    <img src="/images/clean/volunteers.jpg" alt="Volunteers working together" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full" />
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-royal-blue/20 rounded-full" />
                </div>
              </div>

              {/* Requirements & Benefits */}
              <div className="mt-16 grid md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100"
                >
                  <h3 className="text-2xl font-bold text-deep-navy mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-gold" />
                    </div>
                    Requirements
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Age 16+ (18+ for overseas deployments)',
                      'Genuine commitment to humanitarian values',
                      'Background check clearance',
                      'Reference from employer/educator',
                      'Agreement to code of conduct',
                      'Minimum 3-month commitment',
                      'English fluency (other languages a plus)',
                      'Travel insurance coverage',
                    ].map((req, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100"
                >
                  <h3 className="text-2xl font-bold text-deep-navy mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                      <Star className="w-5 h-5 text-gold" />
                    </div>
                    Benefits
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Professional development experience',
                      'Letters of recommendation',
                      'Cultural immersion opportunities',
                      'Travel experiences in developing communities',
                      'Skills in humanitarian project management',
                      'Certificate of completion',
                      'Alumni network access',
                      'Accommodation & meals provided',
                    ].map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <div className="w-5 h-5 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Star className="w-3 h-3 text-gold" />
                        </div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Opportunities */}
          {activeTab === 'opportunities' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-4xl font-bold text-deep-navy mb-4 text-center">Current Opportunities</h2>
              <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
                Explore roles that match your skills and passion. All positions include training, support, and meaningful impact.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {opportunities.map((opp, i) => (
                  <motion.div
                    key={opp.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-lift transition-shadow"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <opp.icon className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-deep-navy">{opp.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {opp.locations.map((loc) => (
                            <span key={loc} className="text-xs bg-light-section text-slate-600 px-2 py-1 rounded-full">
                              {loc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-4">{opp.description}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 border-t pt-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {opp.duration}
                      </span>
                      <button className="text-gold hover:text-amber-600 font-medium flex items-center gap-1">
                        Apply
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Apply Form */}
          {activeTab === 'apply' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-deep-navy mb-2">Volunteer Application</h2>
                  <p className="text-slate-600">Fill out the form below and our team will contact you within 48 hours.</p>
                </div>

                {status === 'success' ? (
                  <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Application Submitted!</h3>
                    <p className="text-green-700">Thank you for your interest. Our volunteer coordination team will review your application and contact you within 48 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-deep-navy mb-2">Full Name *</label>
                        <input type="text" id="name" name="name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all" placeholder="John Doe" />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-deep-navy mb-2">Email *</label>
                        <input type="email" id="email" name="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-deep-navy mb-2">Phone *</label>
                        <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all" placeholder="+1 (555) 123-4567" />
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-sm font-medium text-deep-navy mb-2">Country of Residence *</label>
                        <input type="text" id="country" name="country" required value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all" placeholder="United States" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="role" className="block text-sm font-medium text-deep-navy mb-2">Preferred Role *</label>
                        <select id="role" name="role" required value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all">
                          <option value="">Select a role</option>
                          <option value="teaching">Teaching & Education</option>
                          <option value="healthcare">Healthcare Support</option>
                          <option value="construction">Construction & Infrastructure</option>
                          <option value="women">Women's Empowerment</option>
                          <option value="community">Community Development</option>
                          <option value="environment">Environmental Projects</option>
                          <option value="remote">Remote / Virtual</option>
                          <option value="any">Any / Flexible</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="availability" className="block text-sm font-medium text-deep-navy mb-2">Availability *</label>
                        <select id="availability" name="availability" required value={formData.availability} onChange={(e) => setFormData({...formData, availability: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all">
                          <option value="">Select timeframe</option>
                          <option value="1-3">1-3 months</option>
                          <option value="3-6">3-6 months</option>
                          <option value="6-12">6-12 months</option>
                          <option value="12+">12+ months</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="skills" className="block text-sm font-medium text-deep-navy mb-2">Relevant Skills & Experience</label>
                      <textarea id="skills" name="skills" rows={3} value={formData.skills} onChange={(e) => setFormData({...formData, skills: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none" placeholder="Describe your relevant skills, qualifications, and experience..." />
                    </div>
                    <div>
                      <label htmlFor="motivation" className="block text-sm font-medium text-deep-navy mb-2">Why do you want to volunteer with us? *</label>
                      <textarea id="motivation" name="motivation" required rows={4} value={formData.motivation} onChange={(e) => setFormData({...formData, motivation: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none" placeholder="Share your motivation and what you hope to contribute..." />
                    </div>
                    <button type="submit" disabled={status === 'submitting'} className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-4 px-8 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      {status === 'submitting' ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-24 bg-gradient-to-br from-deep-navy via-royal-blue to-gold text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl font-medium leading-relaxed mb-8">Have questions? Our volunteer team is here to help.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:volunteer@buildwithlucas.org" className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-xl hover:bg-white/20 transition-all">
                <Mail className="w-5 h-5" />
                volunteer@buildwithlucas.org
              </a>
              <a href="tel:+34961234567" className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-xl hover:bg-white/20 transition-all">
                <Phone className="w-5 h-5" />
                +34 96 123 4567
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}