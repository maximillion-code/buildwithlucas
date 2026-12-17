'use client';

import React from 'react';
import { ArrowLeft, Globe, BookOpen, Stethoscope, Home, Sprout, Heart, Users, Award, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Globe,
  BookOpen,
  Stethoscope,
  Home,
  Sprout,
};

export function ProgrammesContent() {
  const programmes = [
    {
      id: 'feeding-hope',
      title: 'Feeding Hope',
      description: 'Providing nutritious meals and clean water to children and families in need across our operational areas.',
      icon: 'Globe',
      focus: ['Food Security', 'Clean Water', 'Nutrition'],
      countries: ['Kenya', 'Nigeria', 'Uganda', 'Tanzania'],
      image: '/hero-feeding.jpg',
      color: 'from-emerald-500 to-teal-600',
      stats: { meals: '2.5M+', families: '45K+', wells: '120+' },
    },
    {
      id: 'education-for-all',
      title: 'Education for All',
      description: 'Building schools, training teachers, and providing educational resources to empower the next generation.',
      icon: 'BookOpen',
      focus: ['School Construction', 'Teacher Training', 'Literacy'],
      countries: ['Nigeria', 'Spain', 'India', 'Brazil'],
      image: '/education.jpg',
      color: 'from-blue-500 to-indigo-600',
      stats: { schools: '87', students: '18K+', teachers: '420+' },
    },
    {
      id: 'healthcare-for-humanity',
      title: 'Healthcare for Humanity',
      description: 'Supporting local healthcare facilities with equipment, training, and essential medical supplies.',
      icon: 'Stethoscope',
      focus: ['Medical Equipment', 'Health Training', 'Preventive Care'],
      countries: ['Kenya', 'Nigeria', 'Spain', 'Romania'],
      image: '/healthcare2.jpg',
      color: 'from-red-500 to-rose-600',
      stats: { clinics: '34', patients: '95K+', staff: '180+' },
    },
    {
      id: 'stronger-communities',
      title: 'Stronger Communities',
      description: 'Strengthening local economies through sustainable development projects and skills training.',
      icon: 'Home',
      focus: ['Vocational Training', 'Microfinance', 'Infrastructure'],
      countries: ['Spain', 'Nigeria', 'India'],
      image: '/volunteers.jpg',
      color: 'from-amber-500 to-orange-600',
      stats: { jobs: '3.2K', loans: '1.8K', centers: '12' },
    },
    {
      id: 'sustainable-tomorrow',
      title: 'A Sustainable Tomorrow',
      description: 'Environmental projects promoting sustainable agriculture and renewable energy solutions.',
      icon: 'Sprout',
      focus: ['Renewable Energy', 'Sustainable Farming', 'Climate Resilience'],
      countries: ['Spain', 'Kenya', 'India'],
      image: '/feeding2.jpg',
      color: 'from-green-500 to-emerald-600',
      stats: { farms: '200+', solar: '50+', hectares: '1.5K+' },
    },
  ];

  return (
    <div className="min-h-screen bg-light-background">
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
              <span className="text-deep-navy">Our</span>{' '}
              <span className="text-gold">Programmes</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Five core areas of focus that guide all our work worldwide, creating sustainable change in communities across continents.
            </p>
          </motion.div>
        </div>
      </section>

      {/* U-Shaped Overlapping Cards */}
      <section className="relative -mt-20 z-10 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {programmes.map((programme, i) => {
              const IconComponent = iconMap[programme.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={programme.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative bg-gradient-to-br ${programme.color} rounded-2xl p-6 text-white h-[320px] flex flex-col overflow-hidden`}
                >
                  <div className="absolute inset-0 opacity-10">
                    <img src={programme.image} alt={programme.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="relative z-10 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        {IconComponent && React.createElement(IconComponent, { className: 'w-4 h-4' })}
                      </div>
                      <span className="text-xs font-medium opacity-90">Programme {i + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2">{programme.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed flex-1">{programme.description}</p>
                    <a href={`/programmes/${programme.id}`} className="inline-flex items-center gap-1 mt-4 text-white font-medium hover:underline text-sm">
                      Learn More
                      <ArrowLeft className="w-3 h-3 rotate-180" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programme Details with Images - Split Layout */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          {programmes.map((programme, i) => {
            const IconComponent = iconMap[programme.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={programme.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="max-w-6xl mx-auto mb-24 last:mb-0 grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${i % 2 === 1 ? 'order-2' : ''}`}>
                  <img
                    src={programme.image}
                    alt={programme.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{programme.title}</h3>
                    <p className="text-white/80 max-w-xs">{programme.description}</p>
                  </div>
                </div>

                <div className={i % 2 === 1 ? 'order-1' : ''}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-10 h-10 ${programme.color} rounded-full flex items-center justify-center`}>
                      {IconComponent && React.createElement(IconComponent, { className: 'w-5 h-5 text-white' })}
                    </div>
                    <span className="text-sm font-medium text-gold">Programme {i + 1}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-deep-navy mb-4">{programme.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed mb-6">{programme.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {Object.entries(programme.stats).map(([key, value]) => (
                      <div key={key} className="text-center p-4 bg-light-section rounded-xl">
                        <div className="text-2xl font-bold text-gold">{value}</div>
                        <div className="text-xs text-slate-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-deep-navy mb-3">Focus Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {programme.focus.map((item) => (
                        <span key={item} className="text-sm bg-gold/10 text-gold px-3 py-1 rounded-full">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-deep-navy mb-3">Active In</h3>
                    <div className="flex flex-wrap gap-2">
                      {programme.countries.map((country) => (
                        <span key={country} className="text-sm bg-light-section text-slate-600 px-3 py-1 rounded-full">
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={`/programmes/${programme.id}`}
                    className="inline-flex items-center gap-2 text-royal-blue font-medium hover:text-gold transition-colors"
                  >
                    Learn More
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Impact Banner */}
      <section className="py-24 bg-gradient-to-br from-deep-navy via-royal-blue to-gold text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">
              Every Programme Creates
            </h2>
            <p className="text-xl font-medium leading-relaxed mb-8">
              Real Change. Real Lives. Real Hope.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold">4.5M+</div>
                <div className="text-white/70">Total Beneficiaries</div>
              </div>
              <div>
                <div className="text-4xl font-bold">25</div>
                <div className="text-white/70">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold">94%</div>
                <div className="text-white/70">Funds to Programs</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
