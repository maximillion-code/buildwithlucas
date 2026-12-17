'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ProjectHeroProps {
  project: {
    title: string;
    description: string;
    location: string;
    status: string;
    startDate: string;
    image: string;
  };
  impactItems?: string[];
}

export function ProjectHero({ project, impactItems }: ProjectHeroProps) {
  return (
    <>
      {/* Hero Section with Photo */}
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/80 via-deep-navy/50 to-deep-navy/90" />
        </div>

        <div className="relative z-10 flex items-end h-full">
          <div className="container mx-auto px-4 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="max-w-4xl"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-gold hover:text-white text-sm font-medium mb-6 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to All Projects
              </Link>
              <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium rounded-full mb-6">
                {project.location} • {project.status.charAt(0).toUpperCase() + project.status.slice(1)} since {project.startDate}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>
    </>
  );
}