'use client';

import { motion } from 'framer-motion';

export default function ImpactStats() {
  const stats = [
    { value: '95%', label: 'Fund Allocation' },
    { value: '2M+', label: 'Lives Transformed' },
    { value: '15K+', label: 'Volunteers Engaged' },
    { value: '500+', label: 'Projects Worldwide' },
    { value: '25 Countries', label: 'Operating In' },
    { value: '100%', label: 'Transparency' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-light-section to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-deep-navy mb-6">
            Our Impact
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Numbers that speak to our global reach and the communities we've empowered.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center p-6 bg-white rounded-xl shadow-soft"
            >
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">{stat.value}</div>
              <p className="text-slate-600 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}