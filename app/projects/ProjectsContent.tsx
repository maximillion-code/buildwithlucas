'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export function ProjectsContent() {
  const projects = [
    {
      id: 'feeding-hope-kenya',
      title: 'Feeding Hope - Kenya',
      location: 'Kenya',
      description: 'Providing daily meals to over 5,000 children in rural Kenyan communities. We\'ve built 8 community kitchens and trained 45 local volunteers. New water wells installed in 12 villages, serving 2,800 families.',
      impact: '92% Communities Reached',
      stats: '5,000+ children fed daily • 8 community kitchens built • 12 water wells installed • 2,800 families with clean water',
      categories: ['Food Security', 'Clean Water', 'Nutrition'],
      image: '/images/clean/hero-feeding.jpg',
      color: 'bg-green-600',
      accent: 'text-green-400',
      bgGradient: 'from-green-600 to-green-800',
    },
    {
      id: 'education-hub-valencia',
      title: 'Education Hub - Valencia',
      location: 'Spain',
      description: 'A community learning center providing education and skills training for 300+ youth annually. Features computer labs, vocational workshop spaces, and mentorship programs connecting local students with university volunteers.',
      impact: '300+ Youth Trained Annually',
      stats: '300+ youth trained annually • 12 mentors connected • 5 vocational programs • 2 computer labs',
      categories: ['Education', 'Technology', 'Vocational Training'],
      image: '/images/clean/education.jpg',
      color: 'bg-red-600',
      accent: 'text-red-400',
      bgGradient: 'from-red-600 to-red-800',
    },
    {
      id: 'solar-schools-india',
      title: 'Solar Schools Initiative',
      location: 'India',
      description: 'Installing solar power systems at 12 schools across rural India, providing clean electricity for classrooms, computer labs, and community spaces. Training local technicians to maintain systems for long-term sustainability.',
      impact: '12 Schools Electrified',
      stats: '12 schools electrified • 48 solar panels installed • 200+ students reached • 15 technicians trained',
      categories: ['Renewable Energy', 'Education', 'Sustainability'],
      image: '/images/clean/feeding2.jpg',
      color: 'bg-yellow-600',
      accent: 'text-yellow-400',
      bgGradient: 'from-yellow-600 to-yellow-800',
    },
  ];

  const allStats = [
    { value: '42', label: 'Active Projects', color: 'text-royal-blue' },
    { value: '156', label: 'Communities Served', color: 'text-gold' },
    { value: '1.2M', label: 'People Reached', color: 'text-humanitarian-green' },
  ];

  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      <main>
        {/* Hero Section with Photo */}
        <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/clean/hero-feeding.jpg"
              alt="Children receiving meals at community kitchen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/80 via-deep-navy/60 to-deep-navy/90" />
          </div>

          <div className="relative z-10 flex items-end h-full">
            <div className="container mx-auto px-4 pb-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="max-w-4xl"
              >
                <span className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium rounded-full mb-6">
                  Our Projects
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif">
                  Building Sustainable Change Worldwide
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
                  From emergency response to long-term development, explore how we're creating lasting impact across 9 countries through transparent, community-driven humanitarian projects.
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

        {/* U-Shaped Overlapping Cards */}
        <section className="relative -mt-20 z-20 pb-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
                  className="relative group"
                >
                  <Link href={`/projects/${project.id}`} className="block h-full">
                    {/* Image */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Category badges */}
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                        {project.categories.slice(0, 2).map((cat) => (
                          <span key={cat} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/30">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content Card - U-shaped overlap */}
                    <div className={`relative mt-[-60px] ${project.color} rounded-2xl p-6 md:p-8 shadow-2xl z-10`}>
                      <div className="text-sm text-white/70 mb-2">Project • {project.location}</div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
                      <p className="text-white/80 text-sm md:text-base leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-white/20">
                        <div className={`flex items-center gap-2 ${project.accent}`}>
                          <div className="w-2 h-2 rounded-full bg-current" />
                          <span className="text-sm font-medium">Active Project</span>
                        </div>
                        <span className="text-white/60 text-sm group-hover:text-white transition-colors">
                          Learn more →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats Banner */}
        <section className="relative bg-deep-navy py-16">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-royal-blue/10 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-3 gap-8">
              {allStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                    {stat.value}
                  </div>
                  <p className="text-slate-300 text-sm md:text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Project Cards - Split Layout */}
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
                Project Highlights
              </h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Deep dive into our flagship projects transforming communities across the globe
              </p>
            </motion.div>

            <div className="space-y-16">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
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
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/60 to-transparent" />
                    </div>
                    {/* Floating impact badge */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -bottom-6 -left-6 lg:-left-10 bg-gold text-deep-navy px-6 py-4 rounded-xl shadow-xl font-bold text-lg"
                    >
                      {project.impact}
                    </motion.div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
                      <span className="inline-block px-3 py-1 bg-gold/20 text-gold text-sm font-medium rounded-full mb-4">
                        {project.location} • Active since 2023
                      </span>
                      <h3 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-serif">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.categories.map((cat) => (
                          <span key={cat} className="text-xs bg-gold/20 text-deep-navy px-3 py-1 rounded-full">
                            {cat}
                          </span>
                        ))}
                      </div>

                      <div className="bg-light-section rounded-xl p-6 mb-6">
                        <p className="text-slate-600 text-sm mb-2">Full Impact</p>
                        <p className="text-deep-navy font-medium">{project.stats}</p>
                      </div>

                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-deep-navy text-white font-medium rounded-full hover:bg-royal-blue transition-all"
                      >
                        View Project Details
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Fingerprints Banner */}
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

        {/* Newsletter CTA */}
        <section className="py-24 bg-light-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4 font-serif">
                Stay Updated on Our Projects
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}