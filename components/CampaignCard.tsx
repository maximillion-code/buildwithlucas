'use client';

import { motion } from 'framer-motion';

interface CampaignCardProps {
  title: string;
  country: string;
  summary: string;
  image: string;
  progress: number;
  goal?: number;
  raised?: number;
  endDate: string | Date;
  href: string;
  dark?: boolean;
  featured?: boolean;
}

export default function CampaignCard({
  title,
  country,
  summary,
  image,
  progress,
  goal,
  raised,
  endDate,
  href,
  dark = false,
  featured = false,
}: CampaignCardProps) {
  const cardClass = dark
    ? 'countdown-pill-dark bg-black/50 border-gold'
    : 'countdown-pill bg-white/90';

  const gradientClass = dark
    ? 'from-black/70 to-deep-navy'
    : 'from-white/95 to-white';

  return (
    <motion.a
      href={href}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-all ${cardClass}`}
    >
      <div className="relative h-48 md:h-56">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 z-10">
          <span className="text-xs font-bold text-white/90 bg-gold/20 px-3 py-1 rounded-full backdrop-blur-sm">
            {country}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 z-10">
          <div className="hidden group-hover:block">
            <div className="countdown-pill countdonut-pulse">
              <span className="text-xs text-slate-300">Time Left</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg sm:text-xl font-bold text-deep-navy leading-tight">
            {title}
          </h3>
          {raised && goal && (
            <span className="text-xs bg-gold/10 text-gold-dark px-2 py-1 rounded-full font-medium">
              {raised >= goal ? 'Goal Met' : `$${raised.toLocaleString()} / $${goal.toLocaleString()}`}
            </span>
          )}
        </div>

        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
          {summary}
        </p>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-2 bg-gold rounded-full"
              style={{ width: `${progress}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="flex gap-2 text-xs text-slate-500">
          <a
            href={href}
            className="text-gold hover:text-gold-dark font-medium transition-colors"
          >
            View Details →
          </a>
        </div>
      </div>
    </motion.a>
  );
}