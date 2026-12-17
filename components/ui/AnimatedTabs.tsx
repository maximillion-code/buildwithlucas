'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  image: string;
  alt: string;
  content: React.ReactNode;
}

interface AnimatedTabsProps {
  tabs: Tab[];
}

export function AnimatedTabs({ tabs }: AnimatedTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');

  const activeTabData = tabs.find(t => t.id === activeTab);

  return (
    <div className="w-full">
      <motion.div
        className="flex flex-wrap gap-2 mb-6 p-2 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/30"
        initial="hidden"
        animate="show"
        variants={{ hidden: { opacity: 1 }, show: { opacity: 1 } }}
      >
        {tabs.map((tab, index) => (
          <motion.button
            key={tab.id}
            className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeTab === tab.id ? 'bg-gold text-white' : 'bg-white/60 hover:bg-white/80 text-deep-navy'
            }`}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            style={{
              boxShadow: activeTab === tab.id
                ? '0 4px 20px rgba(217, 163, 41, 0.3)'
                : '0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            {tab.icon && <span className="mr-2">{tab.icon}</span>}
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-gold rounded-xl"
                style={{ zIndex: 10 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence initial={false}>
        {activeTabData && (
          <motion.div
            key={activeTabData.id}
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
              exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
            }}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-white/30 overflow-hidden">
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={activeTabData.image}
                  alt={activeTabData.alt}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold font-serif">{activeTabData.label}</h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  {activeTabData.content}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}