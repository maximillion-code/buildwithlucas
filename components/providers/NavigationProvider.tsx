'use client';

import { createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationContextType {
  prevPath: string | null;
  isNavigating: boolean;
  animationKey: string | null;
}

const defaultContextValue: NavigationContextType = {
  prevPath: null,
  isNavigating: false,
  animationKey: null,
};

const NavigationContext = createContext<NavigationContextType>(defaultContextValue);

export function useNavigation() {
  return useContext(NavigationContext);
}

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}