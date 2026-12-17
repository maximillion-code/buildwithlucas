'use client';

import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function AboutContent() {
  const iconMap = {
    Calendar: React.forwardRef<SVGSVGElement, React.SVGAttributes<SVGSVGElement>>((props, ref) => (
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
    )) as any,
    Globe: React.forwardRef<SVGSVGElement, React.SVGAttributes<SVGSVGElement>>((props, ref) => (
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
    )) as any,
    Award: React.forwardRef<SVGSVGElement, React.SVGAttributes<SVGSVGElement>>((props, ref) => (
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="8" cy="8" r="6"/><circle cx="16" cy="16" r="6"/><path d="M15.09 14A9 9 0 0 1 8 15.09"/><path d="M14 8.02A9 9 0 0 1 9 9.9"/></svg>
    )) as any,
    Users: React.forwardRef<SVGSVGElement, React.SVGAttributes<SVGSVGElement>>((props, ref) => (
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )) as any,
    Heart: React.forwardRef<SVGSVGElement, React.SVGAttributes<SVGSVGElement>>((props, ref) => (
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
    )) as any,
  };

  const stats = [
    { value: '15', label: 'Years of Impact', icon: 'Calendar' },
    { value: '25', label: 'Countries', icon: 'Globe' },
    { value: '500+', label: 'Projects Completed', icon: 'Award' },
    { value: '15K+', label: 'Volunteers', icon: 'Users' },
  ];

  const team = [
    { name: 'Lucas Damien Robert', role: 'Founder & President' },
    { name: 'Maria Santos', role: 'Director of Programs' },
    { name: 'James Okafor', role: 'Director of Operations' },
    { name: 'Dr. Elena Vasquez', role: 'Director of Healthcare' },
  ];

  const timeline = [
    {
      year: '2009',
      title: 'The Spark of Hope',
      description: 'While volunteering at a refugee center in Valencia, Lucas Damien Robert was moved by the stories of displacement and resilience. He saw a gap between international aid and local capacity building that needed addressing.',
    },
    {
      year: '2010',
      title: 'Building Foundations',
      description: 'After legal confirmation in Spain, BUILD WITH LUCAS was formally established with a mission to create sustainable change through community-led projects.',
    },
    {
      year: '2015',
      title: 'Global Expansion',
      description: 'Our first international projects launched in Kenya and Nigeria, marking the beginning of our expansion across Africa, Europe, and Asia.',
    },
    {
      year: '2024',
      title: 'Today',
      description: 'Today, BUILD WITH LUCAS operates in 25 countries, working with local partners and communities to build a more equitable world, one village at a time.',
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

      {/* Hero Section with Photo */}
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
              <span className="text-deep-navy">About</span>{' '}
              <span className="text-gold">Us</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Building Hope. Changing Lives. Creating a Better World.
            </p>
          </motion.div>
        </div>
      </section>

      {/* U-Shaped Overlapping Cards */}
      <section className="relative -mt-20 z-10 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 - Green */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-gradient-to-br from-humanitarian-green to-teal-600 rounded-2xl p-8 text-white h-[400px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  {React.createElement(iconMap.Heart, { className: 'w-5 h-5' })}
                </div>
                <span className="text-sm font-medium opacity-90">Education</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Education for All</h3>
              <p className="text-white/80 leading-relaxed flex-1">
                Building schools, training teachers, and providing educational resources to empower the next generation across Africa, Europe, and Asia.
              </p>
              <a href="/programmes/education-for-all" className="inline-flex items-center gap-2 mt-6 text-white font-medium hover:underline">
                Learn More
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </a>
            </motion.div>

            {/* Card 2 - Red */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 text-white h-[400px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  {React.createElement(iconMap.Award, { className: 'w-5 h-5' })}
                </div>
                <span className="text-sm font-medium opacity-90">Healthcare</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Healthcare for Humanity</h3>
              <p className="text-white/80 leading-relaxed flex-1">
                Supporting local healthcare facilities with equipment, training, and essential medical supplies in underserved communities worldwide.
              </p>
              <a href="/programmes/healthcare-for-humanity" className="inline-flex items-center gap-2 mt-6 text-white font-medium hover:underline">
                Learn More
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </a>
            </motion.div>

            {/* Card 3 - Gold/Yellow */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-gradient-to-br from-gold to-amber-500 rounded-2xl p-8 text-white h-[400px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  {React.createElement(iconMap.Globe, { className: 'w-5 h-5' })}
                </div>
                <span className="text-sm font-medium opacity-90">Community</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Stronger Communities</h3>
              <p className="text-white/80 leading-relaxed flex-1">
                Strengthening local economies through sustainable development projects, vocational training, and microfinance initiatives.
              </p>
              <a href="/programmes/stronger-communities" className="inline-flex items-center gap-2 mt-6 text-white font-medium hover:underline">
                Learn More
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Split About Section with Photo */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-deep-navy mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                BUILD WITH LUCAS is an international humanitarian organization dedicated to
                empowering communities through sustainable development, education, healthcare,
                and humanitarian aid. We work across Africa, Europe, and Asia to create lasting
                positive change in the lives of those who need it most.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Founded in 2009 by Lucas Damien Robert, we operate on the principles of
                dignity, solidarity, and transparency. Every project we undertake is designed
                with community participation at its core, ensuring local ownership and
                sustainable impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lift">
                <img
                  src="/about-feeding.jpg"
                  alt="Community workshop in Kenya"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-royal-blue/20 rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <h2 className="text-4xl font-bold text-deep-navy mb-6">
              Our Story
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              From a single village in Spain to projects spanning five continents, discover
              how a vision of hope transformed into global impact.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex md:flex-row flex-col md:items-center gap-8 p-6 bg-light-section rounded-2xl">
                    <div className="text-center md:w-32 flex-shrink-0">
                      <div className="text-4xl font-bold text-gold">{item.year}</div>
                      <div className="w-1 h-16 bg-gold/30 mx-auto mt-2" />
                    </div>
                    <div className="text-center md:text-left flex-1">
                      <h3 className="text-2xl font-bold text-deep-navy mb-4">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <h2 className="text-4xl font-bold text-deep-navy mb-6">
              Our Impact at a Glance
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-6 bg-white rounded-xl shadow-soft border border-gray-100"
              >
                {stat.icon && React.createElement(stat.icon, { className: 'w-12 h-12 text-gold mx-auto mb-4' })}
                <div className="text-3xl font-bold text-deep-navy mb-2">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-32 bg-gold/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-deep-navy mb-6">
              Meet Our Leadership
            </h2>
            <p className="text-lg text-slate-600 mb-16 leading-relaxed">
              A dedicated team of leaders committed to our mission and vision worldwide.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-soft"
                >
                  <div className="w-24 h-24 bg-royal-blue rounded-full mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-deep-navy mb-2">{member.name}</h3>
                  <p className="text-slate-600">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dark Fingerprints Banner */}
      <section className="py-24 bg-gradient-to-br from-deep-navy via-royal-blue to-gold text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <p className="text-2xl font-medium leading-relaxed">
              "The best way to find yourself is to lose yourself
              in the service of others." - Mahatma Gandhi
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}