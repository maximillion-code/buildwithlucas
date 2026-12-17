'use client';

import { motion } from 'framer-motion';

interface ProgrammeOverviewProps {
  description: string;
}

export function ProgrammeOverview({ description }: ProgrammeOverviewProps) {
  return (
    <section className="py-24 bg-light-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 font-serif">
              Programme Overview
            </h2>
            <div className="prose prose-deep-navy max-w-none">
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {description}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}