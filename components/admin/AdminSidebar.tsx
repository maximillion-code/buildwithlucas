'use client';

import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Globe,
  CreditCard,
  BarChart3,
  FileText,
  Award,
  Handshake,
  UserPlus,
  Settings,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  {
    title: 'Dashboard',
    url: '/admin',
    icon: LayoutDashboard,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN'],
  },
  {
    title: 'Donations',
    url: '/admin/donations',
    icon: CreditCard,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'FINANCE_ADMIN'],
  },
  {
    title: 'Projects',
    url: '/admin/projects',
    icon: Globe,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'PROGRAMME_MANAGER'],
  },
  {
    title: 'Programmes',
    url: '/admin/programmes',
    icon: FileText,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'PROGRAMME_MANAGER'],
  },
  {
    title: 'Users',
    url: '/admin/users',
    icon: Users,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN'],
  },
  {
    title: 'Volunteers',
    url: '/admin/volunteers',
    icon: UserPlus,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'VOLUNTEER_COORDINATOR'],
  },
  {
    title: 'Partnerships',
    url: '/admin/partnerships',
    icon: Handshake,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN'],
  },
  {
    title: 'Analytics',
    url: '/admin/analytics',
    icon: BarChart3,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'FINANCE_ADMIN'],
  },
  {
    title: 'Sponsorships',
    url: '/admin/sponsorships',
    icon: Award,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN'],
  },
  {
    title: 'News',
    url: '/admin/news',
    icon: FileText,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'COMMUNICATIONS_MANAGER'],
  },
  {
    title: 'Reports',
    url: '/admin/reports',
    icon: FileText,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN', 'FINANCE_ADMIN'],
  },
  {
    title: 'Settings',
    url: '/admin/settings',
    icon: Settings,
    roles: ['SUPER_ADMIN', 'EXECUTIVE_ADMIN'],
  },
];

interface AdminSidebarProps {
  role: string;
}

export default function AdminSidebar({ role }: AdminSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 transition-all duration-300 z-50',
        isCollapsed && 'w-16'
      )}
    >
      <div className="p-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-deep-navy">BWL</span>
        </Link>
      </div>

      <nav className="space-y-1 px-2">
        {adminNavItems
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <Link
              key={item.title}
              href={item.url}
              className={cn(
                'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-slate-100 text-slate-700',
                !isCollapsed && 'justify-center',
                isCollapsed && 'justify-center'
              )}
            >
              <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
              {!isCollapsed && <span>{item.title}</span>}
            </Link>
          ))}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className={cn(
            'flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            'hover:bg-slate-100 text-slate-700'
          )}
        >
          <LogOut className="h-5 w-5 mr-3 flex-shrink-0" />
          {!isCollapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}