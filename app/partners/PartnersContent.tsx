'use client';

import { motion } from 'framer-motion';

const partners = {
  categories: [
    {
      name: 'Government & Institutional',
      icon: '🏛️',
      color: 'bg-blue-600',
      partners: [
        { name: 'European Union', description: 'Education and youth development programs', logo: 'EU', color: 'bg-blue-500' },
        { name: 'USAID', description: 'Health and agricultural development grants', logo: 'USAID', color: 'bg-red-500' },
        { name: 'GIZ Germany', description: 'Water and sanitation infrastructure projects', logo: 'GIZ', color: 'bg-green-500' },
        { name: 'Spanish Agency for Development', description: 'Capacity building in operational countries', logo: 'AECID', color: 'bg-yellow-500' },
      ]
    },
    {
      name: 'UN & Multilateral',
      icon: '🌍',
      color: 'bg-purple-600',
      partners: [
        { name: 'UNICEF', description: 'Child protection and nutrition programs', logo: 'UNICEF', color: 'bg-cyan-500' },
        { name: 'UNDP', description: 'Sustainable development goals implementation', logo: 'UNDP', color: 'bg-blue-500' },
        { name: 'WHO', description: 'Health systems strengthening', logo: 'WHO', color: 'bg-red-500' },
        { name: 'WFP', description: 'Food security and emergency response', logo: 'WFP', color: 'bg-orange-500' },
      ]
    },
    {
      name: 'NGO & Civil Society',
      icon: '🤝',
      color: 'bg-green-600',
      partners: [
        { name: 'Red Cross / Red Crescent', description: 'Emergency response and disaster relief', logo: 'IFRC', color: 'bg-red-500' },
        { name: 'Save the Children', description: 'Child rights and education programs', logo: 'SC', color: 'bg-red-500' },
        { name: 'Oxfam', description: 'Poverty alleviation and advocacy', logo: 'OX', color: 'bg-green-500' },
        { name: 'CARE International', description: 'Women\'s empowerment and humanitarian aid', logo: 'CARE', color: 'bg-blue-500' },
      ]
    },
    {
      name: 'Corporate Partners',
      icon: '🏢',
      color: 'bg-yellow-600',
      partners: [
        { name: 'TechCorp Solutions', description: 'Technology infrastructure & digital tools', logo: 'TC', color: 'bg-indigo-500' },
        { name: 'Global Health Pharma', description: 'Medical supplies & pharmaceutical support', logo: 'GHP', color: 'bg-green-500' },
        { name: 'BuildRight Construction', description: 'Infrastructure & school construction', logo: 'BR', color: 'bg-orange-500' },
        { name: 'SolarFuture Energy', description: 'Renewable energy systems for communities', logo: 'SF', color: 'bg-yellow-500' },
      ]
    }
  ],
  howToPartner: [
    { step: 1, title: 'Explore Partnership Options', description: 'Review our partnership frameworks and criteria to find the best fit for your organization' },
    { step: 2, title: 'Submit Expression of Interest', description: 'Complete our partnership inquiry form with details about your organization and goals' },
    { step: 3, title: 'Collaboration Planning', description: 'Develop joint implementation strategy with measurable impact targets and timelines' },
  ]
};

export function PartnersContent() {
  return (
    <main>
      {/* Hero Section with Photo */}
      <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/clean/hero-feeding.jpg"
            alt="Partners collaborating on humanitarian projects"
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
                Our Partners
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif">
                Building Hope Together
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
                Collaborating with organizations worldwide to maximize our humanitarian impact. Together, we achieve more than we could alone.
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

      {/* U-Shaped Overlapping Category Cards */}
      <section className="relative -mt-20 z-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-6">
            {partners.categories.map((category, index) => (
              <motion.article
                key={category.name}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
                className="relative"
              >
                <div className={`relative ${category.color} rounded-2xl p-6 md:p-8 shadow-2xl h-full`}>
                  <div className="text-center">
                    <span className="text-4xl mb-4 block">{category.icon}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{category.name}</h3>
                    <p className="text-white/80 text-sm leading-relaxed mb-6">
                      {category.partners.length} active partners driving change
                    </p>

                    <div className="space-y-2">
                      {category.partners.slice(0, 2).map((partner) => (
                        <div key={partner.name} className="flex items-center justify-center gap-2 text-white/90 text-sm">
                          <div className={`w-8 h-8 rounded-full ${partner.color} flex items-center justify-center text-xs font-bold`}>
                            {partner.logo}
                          </div>
                          {partner.name}
                        </div>
                      ))}
                      {category.partners.length > 2 && (
                        <div className="flex items-center justify-center gap-2 text-white/70 text-sm">
                          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                            +{category.partners.length - 2}
                          </div>
                          more partners
                        </div>
                      )}
                    </div>
                  </div>
                </div>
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
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">50+</div>
              <p className="text-slate-300 text-sm md:text-base">Active Partners Worldwide</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-royal-blue mb-2">15</div>
              <p className="text-slate-300 text-sm md:text-base">Countries with Partnerships</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-humanitarian-green mb-2">$45M</div>
              <p className="text-slate-300 text-sm md:text-base">In Leveraged Funding</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2">1.2M</div>
              <p className="text-slate-300 text-sm md:text-base">People Reached Together</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Partner Categories - Split Layouts */}
      <section className="py-24 bg-light-background">
        <div className="container mx-auto px-4">
          {partners.categories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: catIndex * 0.1 }}
              className={`mb-24 flex flex-col lg:flex-row gap-12 items-center ${catIndex % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image Side - using clean images */}
              <div className="relative w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={catIndex === 0 ? '/images/clean/education.jpg' : catIndex === 1 ? '/images/clean/healthcare2.jpg' : catIndex === 2 ? '/images/clean/volunteers.jpg' : '/images/clean/feeding2.jpg'}
                    alt={`${category.name} partnership in action`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/60 to-transparent" />
                </div>
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className={`absolute -bottom-6 -left-6 lg:-left-10 ${category.color} text-white px-6 py-4 rounded-xl shadow-xl font-bold text-lg`}
                >
                  {category.partners.length} Partners
                </motion.div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
                  <span className="inline-block px-3 py-1 bg-gold/20 text-gold text-sm font-medium rounded-full mb-4">
                    {category.name} Partners
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6 font-serif">
                    {category.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                    Strategic alliances that amplify our impact across communities worldwide through coordinated action and shared resources.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {category.partners.map((partner) => (
                      <div key={partner.name} className="bg-light-section rounded-xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-14 h-14 rounded-full ${partner.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                          {partner.logo}
                        </div>
                        <div>
                          <h4 className="text-deep-navy font-bold mb-1">{partner.name}</h4>
                          <p className="text-slate-600 text-sm">{partner.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How to Become a Partner */}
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
              Become a Partner
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Join our global network of organizations creating sustainable humanitarian impact together.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {partners.howToPartner.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 md:p-10 shadow-soft relative">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-gold text-deep-navy rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {step.step}
                  </div>
                  <h4 className="text-2xl font-bold text-deep-navy mb-4 mt-4">{step.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="mailto:partnerships@buildwithlucas.org"
              className="inline-block px-10 py-4 rounded-full bg-deep-navy text-white font-bold text-lg shadow-lg hover:bg-royal-blue transition-all"
            >
              Contact Partnerships Team
            </a>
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
              <a
                href="mailto:partnerships@buildwithlucas.org"
                className="inline-block px-8 py-4 rounded-full bg-gold text-deep-navy font-bold text-lg hover:bg-gold-dark transition-all shadow-lg"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-light-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4 font-serif">
              Stay Updated on Partnerships
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Receive partnership announcements, collaboration stories, and ways to get involved.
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
  );
}