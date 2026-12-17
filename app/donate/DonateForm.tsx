'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Globe, Shield, Heart, Bitcoin, Zap, AlertCircle, Mail } from 'lucide-react';

const amounts = [10, 20, 30, 50, 100, 200, 500];
const currencies = ['USD', 'EUR', 'GBP'];

const donationOptions = [
  { title: 'One-time donation', description: 'Make a single contribution to our cause' },
  { title: 'Monthly recurring', description: 'Become a sustaining partner with monthly giving' },
];

const cryptoOptions = [
  {
    name: 'Bitcoin (BTC)',
    symbol: 'BTC',
    address: 'bc1qyrlpqkqdl03kww7n3sw723xd6hn86esk7mfwz0',
    icon: Bitcoin,
    verified: true,
  },
  {
    name: 'Ethereum (ETH) / USDT (ERC20)',
    symbol: 'ETH/USDT ERC20',
    address: '0x517ea723585926098d3aaeb99c897f7edd24c534',
    icon: Zap,
    verified: true,
  },
  {
    name: 'USDT (TRC20)',
    symbol: 'USDT TRC20',
    address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
    icon: Bitcoin,
    verified: true,
    warning: '⚠️ WARNING: This is a TRON TRC20 address. Do NOT send ERC20 or other tokens here - you will lose your funds permanently.',
  },
];

export default function DonateForm() {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [currency, setCurrency] = useState('EUR');
  const [donationType, setDonationType] = useState('one-time');

  return (
    <div className="min-h-screen bg-light-background">
      {/* Azino-Style Top Bar */}
      <section className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <a href="mailto:buildwithlucasngo@outlook.com" className="flex items-center gap-2 text-deep-navy hover:text-royal-blue transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">buildwithlucasngo@outlook.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hero Section with Glass Background */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute -top-60 -left-60 w-96 h-96 bg-royal-blue/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <a href="/" className="flex items-center gap-2 text-gold hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Home
            </a>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-8 inline-block">
              <span className="text-deep-navy">Donate</span>{' '}
              <span className="text-gold">Now</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Your donation provides direct support to communities in need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side: Impact Stories */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-deep-navy mb-6">
                  Your Support Changes Lives
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  Every donation, regardless of size, makes a meaningful difference in the
                  lives of individuals and communities we serve. Your generosity enables us
                  to continue our vital humanitarian work across Africa, Europe, and Asia.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-soft border border-gray-100">
                  <Shield className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-deep-navy mb-2">
                      100% Transparency
                    </h3>
                    <p className="text-slate-600 text-sm">
                      95% of funds go directly to programme implementation. We publish annual
                      financial reports detailing exactly how your donation is used.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-soft border border-gray-100">
                  <Globe className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-deep-navy mb-2">
                      Global Impact
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Your donation supports projects in 25 countries, reaching millions of
                      people with education, healthcare, and emergency assistance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-soft border border-gray-100">
                  <Heart className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-deep-navy mb-2">
                      Tax Deductible
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Donations are tax-deductible in Spain and eligible in most other countries.
                      We provide official receipts for your records.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Donation Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-deep-navy mb-6">
                  Choose Your Donation Method
                </h3>

                {/* Donation Type Tabs */}
                <div className="mb-6">
                  <div className="flex gap-2 mb-4">
                    {donationOptions.map((option) => (
                      <button
                        key={option.title}
                        onClick={() => setDonationType(option.title === 'One-time donation' ? 'one-time' : 'recurring')}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                          donationType === (option.title === 'One-time donation' ? 'one-time' : 'recurring')
                            ? 'bg-gold text-deep-navy shadow-lg'
                            : 'bg-gray-50 text-slate-600 hover:bg-gray-100'
                        }`}
                      >
                        {option.title}
                      </button>
                    ))}
                  </div>
                  {donationType === 'recurring' && (
                    <div className="mb-4 p-3 bg-light-section rounded-lg">
                      <p className="text-xs text-slate-500">
                        <Calendar className="inline w-3 h-3 mr-1" />
                        Monthly giving allows us to plan long-term projects with confidence.
                      </p>
                    </div>
                  )}
                </div>

                {/* Donation Amount */}
                <div className="mb-6">
                  <label className="text-lg font-bold text-deep-navy mb-4 block">
                    Donation Amount
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
                    {amounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-4 rounded-lg border-2 transition-all ${
                          selectedAmount === amount && !customAmount
                            ? 'border-gold bg-gold/10 text-gold font-bold'
                            : 'border-gray-200 hover:border-gold'
                        }`}
                      >
                        €{amount}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min="5"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(0);
                      }}
                      className="flex-1 py-3 px-4 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none text-lg font-medium"
                      placeholder="Custom amount"
                    />
                  </div>
                </div>

                {/* Currency Selector */}
                <div className="mb-6">
                  <label className="text-lg font-bold text-deep-navy mb-4 block">
                    Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full py-3 px-4 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none text-lg"
                  >
                    {currencies.map((curr) => (
                      <option key={curr} value={curr}>
                        {curr}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stripe Note */}
                <div className="mb-6 p-3 bg-light-section rounded-lg text-xs text-slate-500">
                  <p className="mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Your donation is processed securely by Stripe. You can cancel recurring
                    donations at any time.
                  </p>
                </div>

                {/* Continue Button */}
                <button
                  type="button"
                  className="w-full py-4 rounded-xl bg-deep-navy text-white font-bold text-lg shadow-lg hover:bg-royal-blue transition-all"
                >
                  Continue to Payment
                </button>

                <p className="text-xs text-slate-500 text-center mt-4">
                  By donating, you agree to our{' '}
                  <a href="/terms" className="text-royal-blue hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-royal-blue hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Crypto Donations Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-deep-navy mb-8">
              Cryptocurrency Donations
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We accept Bitcoin, Ethereum, and USDT. Copy the wallet address below to send your donation:
            </p>
            <div className="space-y-4 max-w-2xl mx-auto">
              {cryptoOptions.map((crypto, idx) => (
                <motion.div
                  key={crypto.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="bg-light-section rounded-xl p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <crypto.icon className="w-6 h-6 text-gold" />
                        <h5 className="font-bold text-deep-navy text-lg">{crypto.name}</h5>
                        {crypto.verified ? (
                          <span className="text-xs bg-humanitarian-green text-white px-2 py-0.5 rounded-full">Verified</span>
                        ) : (
                          <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full">Not Verified</span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 break-all font-mono bg-white rounded-lg p-3 border border-gray-200">
                      {crypto.address}
                    </p>
                    {crypto.warning && (
                      <div className="flex items-start gap-3 mt-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                        <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-amber-700">{crypto.warning}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-slate-500 text-center mt-8">
              For large cryptocurrency donations or questions, contact{' '}
              <a href="mailto:buildwithlucasngo@outlook.com" className="text-royal-blue hover:underline">
                buildwithlucasngo@outlook.com
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Monthly Giving Section */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-deep-navy mb-8">
              Make a Monthly Commitment
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              Become a sustaining partner with monthly giving. Monthly donors receive exclusive
              impact reports and early access to project updates.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100 max-w-3xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-light-section rounded-xl">
                  <div className="text-3xl font-bold text-gold mb-1">€50</div>
                  <p className="text-slate-500 text-sm">Monthly</p>
                </div>
                <div className="text-center p-4 bg-light-section rounded-xl">
                  <div className="text-3xl font-bold text-gold mb-1">€25</div>
                  <p className="text-slate-500 text-sm">Monthly</p>
                </div>
                <div className="text-center p-4 bg-light-section rounded-xl">
                  <div className="text-3xl font-bold text-gold mb-1">€100</div>
                  <p className="text-slate-500 text-sm">Monthly</p>
                </div>
              </div>
              <button className="px-10 py-4 rounded-full bg-gold text-deep-navy font-bold shadow-lg hover:shadow-xl transition-all">
                Become a Monthly Supporter
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-gradient-to-br from-deep-navy via-royal-blue to-gold text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <p className="text-2xl font-medium leading-relaxed">
              "The best way to find yourself is to lose yourself
              in the service of others." - Mahatma Gandhi
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}