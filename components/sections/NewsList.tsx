'use client';

import { motion } from 'framer-motion';

export default function NewsList() {
  const news = [
    {
      id: '1',
      title: 'Breakthrough in School Water Access in Kenya',
      date: 'December 2024',
      excerpt: 'Thanks to our Healthcare for Humanity programme, three schools in Kisumu now have reliable water systems.',
      category: 'Projects',
    },
    {
      id: '2',
      title: 'BUILD WITH LUCAS Welcomes New Country Representative in Nigeria',
      date: 'November 2024',
      excerpt: "We're excited to announce our partnership with local leader Mary Okon to expand our education initiatives.",
      category: 'News',
    },
    {
      id: '3',
      title: 'Year-End Giving Campaign Reaches €150K Goal',
      date: 'November 2024',
      excerpt: "Thanks to 800 donors, we've exceeded our target to fund the Valencia refugee center.",
      category: 'Donations',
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
            News & Stories
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Stay updated with our latest impact stories and organisation news.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-light-section rounded-xl p-6 shadow-soft hover:shadow-lift transition-all"
            >
              <span className="text-xs bg-gold/20 text-gold px-3 py-1 rounded-full mb-4 inline-block">
                {item.category}
              </span>
              <h3 className="text-xl font-bold text-deep-navy mb-3">{item.title}</h3>
              <p className="text-sm text-slate-500 mb-2">{item.date}</p>
              <p className="text-slate-600 mb-4">{item.excerpt}</p>
              <a
                href={`/news/${item.id}`}
                className="text-gold font-medium hover:text-gold-dark transition-colors"
              >
                Read More →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}