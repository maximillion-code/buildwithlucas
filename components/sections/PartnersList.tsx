'use client';

import { motion } from 'framer-motion';

export default function PartnersList() {
  const partners = [
    { name: 'UNICEF', logo: '/logos/unicef.png' },
    { name: 'UNESCO', logo: '/logos/unesco.png' },
    { name: 'Red Cross', logo: '/logos/red-cross.png' },
    { name: 'Save the Children', logo: '/logos/savechildren.png' },
    { name: 'Oxfam', logo: '/logos/oxfam.png' },
    { name: 'World Food Programme', logo: '/logos/wfp.png' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-deep-navy mb-6">
            Our Partners
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We collaborate with leading international organisations and local partners
            to create lasting change in communities around the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-24 h-12 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-xs text-slate-500">{partner.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}