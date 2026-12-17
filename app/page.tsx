'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProgrammesList, ProjectsFeatured, ImpactStats, NewsList, PartnersList } from '@/components/sections/index';

export default function HomePage() {
  const [heroComplete, setHeroComplete] = useState(false);

  return (
    <div className="min-h-screen bg-light-background text-slate-800">
      {/* Hero Section - Azino Style with Photo Hero */}
      <section className="relative h-screen">
        <Image
          src="/images/clean/hero-feeding.jpg"
          alt="Feeding Hope in action"
          fill
          className="object-cover -z-10"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/80 via-deep-navy/60 to-transparent -z-5" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            onAnimationComplete={() => setHeroComplete(true)}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              BUILD WITH LUCAS
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-8 max-w-2xl mx-auto">
              Building Hope. Changing Lives. Creating a Better World.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/programmes"
                whileHover={{ scale: 1.05 }}
                className="px-8 py-4 rounded-full bg-gold text-deep-navy font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Explore Our Work
              </motion.a>
              <motion.a
                href="/donate"
                whileHover={{ scale: 1.05 }}
                className="px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-deep-navy transition-all"
              >
                Donate Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* U-Shaped Overlapping Cards - Azino Style */}
      <section className="relative -mt-32 z-20" id="about">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Green Card - More Charity Better Lives */}
            <motion.div
              className="relative bg-humanitarian-green rounded-2xl p-8 text-white shadow-2xl flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Image
                src="/images/clean/education.jpg"
                alt="Education in action"
                width={400}
                height={250}
                className="rounded-xl mb-6 object-cover w-full"
              />
              <h3 className="text-2xl font-bold mb-4">More Charity Better Lives</h3>
              <p className="text-white/90 text-sm">
                Empowering communities through sustainable education and skills development.
                Every child deserves the opportunity to learn and thrive.
              </p>
            </motion.div>

            {/* Red/Coral Card - Join Our Volunteers */}
            <motion.div
              className="relative bg-[#E74C3C]/90 rounded-2xl p-8 text-white shadow-2xl flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Image
                src="/images/clean/volunteers.jpg"
                alt="Volunteers making a difference"
                width={400}
                height={250}
                className="rounded-xl mb-6 object-cover w-full"
              />
              <h3 className="text-2xl font-bold mb-4">Join Our Volunteers</h3>
              <p className="text-white/90 text-sm">
                Be part of the movement. Volunteers are the heart of our mission,
                transforming lives across four continents.
              </p>
            </motion.div>

            {/* Yellow/Gold Card - Poor Child's Education */}
            <motion.div
              className="relative bg-gold/95 rounded-2xl p-8 text-deep-navy shadow-2xl flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Image
                src="/images/clean/feeding2.jpg"
                alt="Education for children"
                width={400}
                height={250}
                className="rounded-xl mb-6 object-cover w-full"
              />
              <h3 className="text-2xl font-bold mb-4">Poor Child's Education</h3>
              <p className="text-deep-navy/90 text-sm">
                Providing clean water, sanitation, and educational resources
                to vulnerable children in remote communities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section - Split with Photo Left */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl font-bold text-deep-navy mb-6">
                Who We Are
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                BUILD WITH LUCAS is an international humanitarian organization dedicated to empowering
                vulnerable communities through sustainable development, education, healthcare, and
                disaster relief. We work across Africa, Europe, and Asia, partnering with local
                leaders to create lasting impact.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Founded by Lucas Damien Robert, our organisation operates on the principles of
                transparency, accountability, and community-driven solutions. Every donation
                directly supports our programmes and initiatives worldwide.
              </p>
            </motion.div>

            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src="/images/clean/about-feeding.jpg"
                alt="Community in action"
                width={600}
                height={450}
                className="rounded-2xl shadow-soft object-cover w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dark Fingerprints Banner */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-deep-navy">
          <Image
            src="/images/clean/healthcare2.jpg"
            alt="Hands helping hands"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-deep-navy/80" />
        <div className="relative container mx-auto px-4 text-center">
          <motion.p
            className="text-3xl font-bold text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            "The best way to find yourself is to lose yourself
            in the service of others." - Mahatma Gandhi
          </motion.p>
        </div>
      </section>

      {/* Our Programmes */}
      <ProgrammesList />

      {/* Featured Projects with Countdowns */}
      <ProjectsFeatured />

      {/* Impact Stats */}
      <ImpactStats />

      {/* Partnerships */}
      <PartnersList />

      {/* News */}
      <NewsList />

      {/* Donation CTA - Gradient */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-royal-blue to-gold" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="text-center max-w-4xl mx-auto py-20">
            <h2 className="text-5xl font-bold text-white mb-8 drop-shadow">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Every donation, no matter the size, helps us build hope and create lasting change
              for communities around the world.
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
              {[10, 25, 50, 100, 250, 500].map((amount) => (
                <motion.a
                  key={amount}
                  href={`/donate?amount=${amount}`}
                  whileHover={{ scale: 1.03 }}
                  className="block py-4 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  <span className="text-2xl font-bold text-white">€{amount}</span>
                  <p className="text-white/80 text-sm">One-time donation</p>
                </motion.a>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-deep-navy mb-4">
                Monthly Giving
              </h3>
              <p className="text-slate-600 mb-6">
                Become a sustaining supporter and help us plan long-term projects with confidence.
              </p>
              <div className="flex gap-4 justify-center">
                {['Monthly', 'Quarterly', 'Yearly'].map((freq) => (
                  <motion.button
                    key={freq}
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 rounded-full border-2 border-gold text-gold font-semibold hover:bg-gold hover:text-deep-navy transition-all"
                  >
                    {freq}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-deep-navy mb-6">
              Stay Updated
            </h3>
            <p className="text-lg text-slate-600 mb-8">
              Receive our quarterly newsletter with stories of impact, programme updates, and
              opportunities to get involved.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-gold text-deep-navy font-bold hover:shadow-lg transition-all"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
