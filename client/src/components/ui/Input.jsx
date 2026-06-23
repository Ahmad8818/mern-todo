import { cn } from '../../utils/cn';
import { forwardRef } from 'react';

export const Input = forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full h-10 rounded-xl px-3.5 text-sm bg-white/70 dark:bg-slate-900/60',
        'border border-slate-200 dark:border-slate-700 focus:border-brand-400 dark:focus:border-brand-400',
        'focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition',
        'placeholder:text-slate-400',
        className
      )}
      {...props}
    />
  );
});

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        'w-full rounded-xl px-3.5 py-2.5 text-sm bg-white/70 dark:bg-slate-900/60',
        'border border-slate-200 dark:border-slate-700 focus:border-brand-400 dark:focus:border-brand-400',
        'focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition resize-none',
        'placeholder:text-slate-400',
        className
      )}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select({ className, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        'h-10 rounded-xl px-3 text-sm bg-white/70 dark:bg-slate-900/60',
        'border border-slate-200 dark:border-slate-700 focus:border-brand-400',
        'focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
});
