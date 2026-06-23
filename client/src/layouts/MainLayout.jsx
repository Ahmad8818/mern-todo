import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar.jsx';

export default function MainLayout() {
  return (
    <div className="min-h-screen relative">
      {/* Decorative backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-20 w-[480px] h-[480px] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-[420px] h-[420px] rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-amber-400/15 blur-3xl" />
        <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [background-size:48px_48px] opacity-40 dark:opacity-30" />
      </div>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center text-xs text-slate-500">
        Built with React, Express, MongoDB Atlas & Cloudinary
      </footer>
    </div>
  );
}
