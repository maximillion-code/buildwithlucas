'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ProjectSidebarProps {
  project: {
    title: string;
    color: string;
    category: string[];
    partners: string[];
  };
  impactItems: string[];
}

export function ProjectSidebar({ project, impactItems }: ProjectSidebarProps) {
  return (
    <>
      {/* Main Content */}
      <section className="relative -mt-20 z-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Sidebar - Key Info Card */}
            <aside className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`relative ${project.color} rounded-2xl p-6 md:p-8 shadow-2xl sticky top-24`}
              >
                <h3 className="text-white mb-6 font-bold text-lg">Project Impact</h3>

                <div className="space-y-5 mb-8">
                  {impactItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <p className="text-white/90 text-sm leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/20">
                  <h4 className="text-white/70 text-sm mb-4">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.category.map((cat) => (
                      <span key={cat} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/30">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <h4 className="text-white/70 text-sm mb-4">Key Partners</h4>
                  <div className="space-y-2">
                    {project.partners.map((partner) => (
                      <div key={partner} className="flex items-center gap-3 text-white/90 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                        {partner}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Support CTA Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-6 bg-white rounded-2xl p-6 md:p-8 shadow-soft sticky top-24"
              >
                <h3 className="text-deep-navy font-bold text-lg mb-4">Support This Project</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Your donation helps sustain and expand projects like {project.title}. Every contribution makes a difference in building hope and creating a better world.
                </p>
                <div className="space-y-3">
                  <a
                    href="/donate"
                    className="block w-full text-center px-6 py-3 rounded-full bg-deep-navy text-white font-medium hover:bg-royal-blue transition-all"
                  >
                    Donate to This Project
                  </a>
                  <Link
                    href="/volunteer"
                    className="block w-full text-center px-6 py-3 rounded-full border border-deep-navy text-deep-navy font-medium hover:bg-deep-navy hover:text-white transition-all"
                  >
                    Volunteer Opportunities
                  </Link>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}