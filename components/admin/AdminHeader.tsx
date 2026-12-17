'use client';

import { Session } from 'next-auth';
import { Bell, Menu, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExtendedUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string;
}

interface AdminHeaderProps {
  user: ExtendedUser;
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  return (
    <header className="fixed top-0 left-64 h-16 bg-white border-b border-slate-200 px-6 z-40 flex items-center justify-between">
      <div className="flex-1 flex items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-lg hover:bg-slate-100">
          <Bell className="h-5 w-5 text-slate-600" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-sm font-medium text-slate-900">
              {user?.name || user?.email}
            </div>
            <div className="text-xs text-slate-500">
              {user?.role?.replace('_', ' ')}
            </div>
          </div>
          <div className="h-8 w-8 rounded-full bg-gold flex items-center justify-center">
            <span className="text-sm font-medium text-deep-navy">
              {user?.name?.[0] || user?.email?.[0]?.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}