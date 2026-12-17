'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Heart, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/programmes', label: 'Our Causes' },
  { href: '/events', label: 'Events' },
  { href: '/pages', label: 'Pages' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-md">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/images/clean/logo-transparent.png"
            alt="BUILD WITH LUCAS"
            className="w-7 h-7 object-contain"
          />
          <span className="text-3xl font-extrabold text-deep-navy tracking-tight">
            BUILD WITH LUCAS
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-deep-navy hover:text-royal-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="mailto:buildwithlucasngo@outlook.com"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-deep-navy text-sm font-medium transition-all hover:bg-gold-dark"
          >
            <Mail className="w-4 h-4" /> Email
          </Link>
          <Link
            href="tel:+447892952821"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-deep-navy text-sm font-medium transition-all hover:bg-gold-dark"
          >
            <Phone className="w-4 h-4" /> +44 7892 952821
          </Link>
        </div>

        <Link
          href="/donate"
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-deep-navy text-white text-sm font-medium shadow-lg hover:bg-royal-blue transition-all animate-pulse-gold"
        >
          <Heart className="w-4 h-4" /> Donate
        </Link>

        <motion.button
          className="md:hidden p-2 text-deep-navy hover:text-royal-blue transition-colors"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.95 }}
          initial={{ rotate: 0 }}
          animate={{ rotate: isMenuOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-b border-gray-100 py-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <motion.div
              className="container mx-auto px-4 space-y-4"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg text-lg font-medium text-slate-700 hover:bg-light-section hover:text-royal-blue transition-all"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: navLinks.length * 0.05 }}
              >
                <Link
                  href="/donate"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-lg font-medium text-white bg-deep-navy hover:bg-royal-blue transition-all"
                >
                  Donate
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}