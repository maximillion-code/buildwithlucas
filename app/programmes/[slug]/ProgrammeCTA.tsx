'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ProgrammeCTAProps {
  programmeTitle: string;
}

export function ProgrammeCTA({ programmeTitle }: ProgrammeCTAProps) {
  return (
    <section className="py-24 bg-light-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4 font-serif">
            Help Us Expand This Programme
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Your donation helps us extend the impact of {programmeTitle} to more communities in need.
          </p>
          <Link
            href="/donate"
            className="inline-block px-10 py-4 rounded-full bg-deep-navy text-white font-bold text-lg shadow-lg hover:bg-royal-blue transition-all"
          >
            Donate to {programmeTitle}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}