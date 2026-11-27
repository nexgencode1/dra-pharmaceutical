'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingActions from './FloatingActions';

export default function AppShell({ initialData, children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  // When inside Admin, public Navbar, Footer, and Floating WhatsApp/Call are completely excluded
  if (isAdminRoute) {
    return <div className="min-h-screen bg-slate-900 text-slate-100">{children}</div>;
  }

  return (
    <>
      <Navbar initialData={initialData} />
      <main className="flex-1">{children}</main>
      <Footer initialData={initialData} />
      <FloatingActions initialData={initialData} />
    </>
  );
}
