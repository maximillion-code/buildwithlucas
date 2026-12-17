'use client';

import { motion } from 'framer-motion';

interface ProjectGalleryProps {
  project: {
    title: string;
    image: string;
  };
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
        <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-8 font-serif">
          Project Gallery
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <img
              src={project.image}
              alt={`${project.title} - Main`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="font-medium">{project.title}</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <img
              src="/images/clean/volunteers.jpg"
              alt={`${project.title} - Community`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="font-medium">Community Impact</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
            <img
              src="/images/clean/about-feeding.jpg"
              alt={`${project.title} - Volunteers`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="font-medium">Volunteers in Action</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}