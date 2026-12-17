'use client';

import dynamic from 'next/dynamic';

const NavigationProvider = dynamic(
  () => import('./NavigationProvider').then((mod) => mod.NavigationProvider),
  { ssr: false }
);

export function NavigationProviderWrapper({ children }: { children: React.ReactNode }) {
  return <NavigationProvider>{children}</NavigationProvider>;
}