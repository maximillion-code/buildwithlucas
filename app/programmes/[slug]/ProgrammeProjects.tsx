'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import Link from 'next/link';

interface ProgrammeProjectsProps {
  projects: Array<{
    name: string;
    description: string;
    location: string;
    image: string;
  }>;
  color: string;
}

export function ProgrammeProjects({ projects, color }: ProgrammeProjectsProps) {
  return (
    <section className="py-24 bg-light-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4 font-serif">
            Current Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Explore the active projects under this programme making real impact in communities
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image Side */}
              <div className="relative w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/60 to-transparent" />
                </div>
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className={`absolute -bottom-6 -left-6 lg:-left-10 ${color} text-white px-6 py-4 rounded-xl shadow-xl font-bold text-lg`}
                >
                  {project.location}
                </motion.div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
                  <span className="inline-block px-3 py-1 bg-gold/20 text-gold text-sm font-medium rounded-full mb-4">
                    Active Project
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-serif">
                    {project.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 text-slate-600">
                    <Globe className="w-5 h-5 text-gold" />
                    <span className="font-medium">{project.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}