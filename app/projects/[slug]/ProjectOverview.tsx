'use client';

import { motion } from 'framer-motion';

interface ProjectOverviewProps {
  fullDescription: string;
}

export function ProjectOverview({ fullDescription }: ProjectOverviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
        <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 font-serif">
          Project Overview
        </h2>
        <div className="prose prose-deep-navy max-w-none">
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            {fullDescription}
          </p>
        </div>
      </div>
    </motion.div>
  );
}