'use client';

import { motion } from 'framer-motion';
import CountdownTimer from '../CountdownTimer';

interface Project {
  id: string;
  title: string;
  country: string;
  progress: number;
  image: string;
  summary: string;
  endDate: string;
  raised?: number;
  goal?: number;
}

export default function ProjectsFeatured() {
  const projects: Project[] = [
    {
      id: 'feeding-hope-kenya',
      title: 'Feeding Hope - Kenya',
      country: 'Kenya',
      progress: 95,
      image: '/images/project-kenya.jpg',
      summary: 'Providing daily meals to over 5,000 children in rural Kenyan communities through 8 community kitchens.',
      endDate: '2026-12-31',
      raised: 52000,
      goal: 55000,
    },
    {
      id: 'education-hub-valencia',
      title: 'Education Hub - Valencia',
      country: 'Spain',
      progress: 75,
      image: '/images/project-spain.jpg',
      summary: 'A community learning center providing education and skills training for 300+ youth annually.',
      endDate: '2027-06-30',
      raised: 32000,
      goal: 45000,
    },
    {
      id: 'solar-schools-india',
      title: 'Solar Schools Initiative',
      country: 'India',
      progress: 60,
      image: '/images/project-nigeria.jpg',
      summary: 'Installing solar power systems at 12 schools across rural India, reaching 200+ students.',
      endDate: '2027-03-15',
      raised: 15000,
      goal: 25000,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-deep-navy mb-6">
            <span className="font-serif">Featured Projects</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            See our current initiatives making an impact across our partner communities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-all"
            >
              <div className="relative h-48 bg-cover bg-center" style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${project.image})`
              }}>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs bg-white/20 px-3 py-1 rounded-full text-white backdrop-blur-sm">
                    {project.country}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <div className="countdown-pill countdonut-pulse">
                    <CountdownTimer targetDate={project.endDate} precision={1} dark />
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white/95 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-deep-navy mb-2 font-serif">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{project.summary}</p>

                <div className="mb-4">
                  <div className="flex justify-between text-sm text-slate-500 mb-2">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-2 rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="text-xs text-slate-500 mb-3">
                  Project ends: {new Date(project.endDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </div>

                <a
                  href={`/projects/${project.id}`}
                  className="text-gold font-medium hover:text-gold-dark transition-colors inline-flex items-center gap-1"
                >
                  View Details →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}