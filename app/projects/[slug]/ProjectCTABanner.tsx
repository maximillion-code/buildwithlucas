'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function ProjectCTABanner() {
  return (
    <section className="relative bg-deep-navy py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/fingerprint-pattern.svg')] bg-center bg-cover opacity-5" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium rounded-full mb-6">
              Partner With Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
              Join Us in Building Hope
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              We welcome partnership opportunities with organizations that share our commitment to sustainable humanitarian development. Together, we can reach more communities in need.
            </p>
            <Link
              href="/partners"
              className="inline-block px-8 py-4 rounded-full bg-gold text-deep-navy font-bold text-lg hover:bg-gold-dark transition-all shadow-lg"
            >
              Learn About Partnerships
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}