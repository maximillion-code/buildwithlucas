"use client";
import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Programmes', href: '/programmes' },
    { label: 'Donate', href: '/donate' },
    { label: 'Contact', href: '/contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Financial Transparency', href: '/transparency' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/Buildwithlucasngo', label: 'Facebook' },
    { icon: Twitter, href: 'https://x.com/Buildwithlucasngo', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/Buildwithlucasngo', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/Buildwithlucasngo', label: 'Instagram' },
  ];

  return (
    <footer className="bg-deep-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-gold mb-4">BUILD WITH LUCAS</h3>
            <p className="text-slate-300 leading-relaxed">
              Building Hope. Changing Lives. Creating a Better World.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 bg-light-section rounded-full flex items-center justify-center hover:bg-gold transition-all"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5 text-deep-navy" />
                </a>
              ))}
            </div>

            <div>
              <p className="text-slate-300 mb-2">Subscribe to our newsletter</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 py-2 px-3 rounded-full border-2 border-gray-600 bg-transparent text-white placeholder:text-slate-400 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-gold text-deep-navy font-medium hover:bg-gold-dark transition-all"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} BUILD WITH LUCAS. All rights reserved.
            Registration pending legal confirmation in Spain.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Registered Office: Valencia, Spain (Pending Legal Confirmation)
          </p>
        </div>
      </div>
    </footer>
  );
}