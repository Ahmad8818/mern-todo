import { NavLink } from 'react-router-dom';
import { Sparkles, LayoutDashboard, ListChecks } from 'lucide-react';
import { ThemeToggle } from './ui/ThemeToggle.jsx';
import { cn } from '../utils/cn';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/todos', label: 'Todos', icon: ListChecks },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 glass-strong border-b border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 via-fuchsia-500 to-amber-400 flex items-center justify-center shadow-glow">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-base leading-none">Tasker</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Premium MERN</div>
          </div>
        </div>
        <nav className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition',
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                )
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
          <div className="mx-2 h-6 w-px bg-slate-200 dark:bg-slate-800" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
