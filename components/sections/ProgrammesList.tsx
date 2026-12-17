'use client';

import { motion } from 'framer-motion';

export default function ProgrammesList() {
  const programmes = [
    {
      id: 'feeding-hope',
      title: 'Feeding Hope',
      description: 'Nutritional support for vulnerable children and families in crisis-affected communities.',
      icon: '🍞',
    },
    {
      id: 'education-for-all',
      title: 'Education for All',
      description: 'Building schools, training teachers, and providing educational resources to underserved communities.',
      icon: '📚',
    },
    {
      id: 'healthcare-for-humanity',
      title: 'Healthcare for Humanity',
      description: 'Mobile clinics, health education, and medical equipment for remote communities.',
      icon: '🏥',
    },
    {
      id: 'stronger-communities',
      title: 'Stronger Communities',
      description: 'Skills training, microfinance, and economic empowerment programs.',
      icon: '💪',
    },
    {
      id: 'sustainable-tomorrow',
      title: 'A Sustainable Tomorrow',
      description: 'Clean water, renewable energy, and environmental conservation projects.',
      icon: '🌱',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-deep-navy mb-6">
            <span className="font-serif">Our Programmes</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We implement targeted, sustainable initiatives across five key areas of impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {programmes.map((programme, i) => (
            <motion.div
              key={programme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-xl p-6 shadow-soft hover:shadow-lift transition-all border border-white/50 backdrop-blur-sm"
            >
              <div className="text-4xl mb-4">{programme.icon}</div>
              <h3 className="text-xl font-bold text-deep-navy mb-3 font-serif">{programme.title}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">{programme.description}</p>
              <a
                href={`/programmes/${programme.id}`}
                className="mt-4 inline-block text-gold font-medium hover:text-gold-dark transition-colors"
              >
                Learn more →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}