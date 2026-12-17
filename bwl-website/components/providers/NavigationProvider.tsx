'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface NavigationContextType {
  prevPath: string | null;
  isNavigating: boolean;
  animationKey: string | null;
}

const NavigationContext = createContext<NavigationContextType>({
  prevPath: null,
  isNavigating: false,
  animationKey: 'initial',
});

export function useNavigation() {
  return useContext(NavigationContext);
}

// Define variants with explicit type to avoid stale type cache issues
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  in: { opacity: 1, y: 0, scale: 1 },
  out: { opacity: 0, y: -20, scale: 0.98 },
};

const tabVariants: Variants = {
  inactive: {
    opacity: 0.3,
    y: 10,
    scale: 0.95,
  },
  active: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const transition = {
  duration: 0.5,
  ease: [0.25, 0.1, 0.25, 1],
  type: 'spring' as const,
  stiffness: 400,
  damping: 30,
};

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState<string | null>(null);

  useEffect(() => {
    setPrevPath(pathname);
  }, [pathname]);

  return (
    <NavigationContext.Provider
      value={{
        prevPath,
        isNavigating: false,
        animationKey: pathname,
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={transition}
          style={{
            willChange: 'transform, opacity',
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </NavigationContext.Provider>
  );
}
