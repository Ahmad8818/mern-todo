import { Inbox } from 'lucide-react';
export function EmptyState({ title = 'Nothing here yet', subtitle, action }) {
  return (
    <div className="text-center py-20">
      <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-fuchsia-500/20 flex items-center justify-center mb-4">
        <Inbox className="w-8 h-8 text-brand-500" />
      </div>
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      {subtitle && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
