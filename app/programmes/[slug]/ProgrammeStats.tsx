'use client';

import { motion } from 'framer-motion';

interface ProgrammeStatsProps {
  stats: Array<{
    label: string;
    value: string;
  }>;
  color: string;
}

export function ProgrammeStats({ stats, color }: ProgrammeStatsProps) {
  return (
    <section className="relative -mt-20 z-20 pb-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
              className="relative"
            >
              <div className={`relative ${color} rounded-2xl p-6 md:p-8 shadow-2xl`}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}