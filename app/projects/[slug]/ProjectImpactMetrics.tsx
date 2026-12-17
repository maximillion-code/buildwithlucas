'use client';

import { motion } from 'framer-motion';

interface ProjectImpactMetricsProps {
  impactItems: string[];
  accent: string;
}

export function ProjectImpactMetrics({ impactItems, accent }: ProjectImpactMetricsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
        <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 font-serif">
          Detailed Impact Metrics
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactItems.map((item, index) => (
            <div key={index} className="bg-light-section rounded-xl p-6 text-center">
              <div className={`text-3xl font-bold ${accent} mb-2`}>
                {item.split(' ')[0]}
              </div>
              <p className="text-slate-600 text-sm">
                {item.replace(/(\d+\+|\d+)/, '').trim()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}