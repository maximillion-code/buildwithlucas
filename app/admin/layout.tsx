import { ReactNode } from 'react';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect('/admin/login');
  }

  const allowedRoles = [
    'SUPER_ADMIN',
    'EXECUTIVE_ADMIN',
    'FINANCE_ADMIN',
    'PROGRAMME_MANAGER',
    'COMMUNICATIONS_MANAGER',
    'VOLUNTEER_COORDINATOR',
    'COUNTRY_REPRESENTATIVE',
    'ADMIN',
  ];

  if (!allowedRoles.includes(session.user?.role as string)) {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminHeader user={session.user} />
      <div className="flex">
        <AdminSidebar role={session.user?.role as string} />
        <main className="flex-1 ml-64 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}