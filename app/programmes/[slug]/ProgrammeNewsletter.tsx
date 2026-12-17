'use client';

import { motion } from 'framer-motion';

export function ProgrammeNewsletter() {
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
            Stay Updated on This Programme
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Receive impact stories, project updates, and ways to help directly in your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" action="/newsletter" method="POST">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-full bg-white border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-deep-navy placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-deep-navy text-white font-medium hover:bg-royal-blue transition-all whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}