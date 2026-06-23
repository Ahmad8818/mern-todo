import { cn } from '../../utils/cn';
export function StatusDot({ status }) {
  const ok = status === 'up' || status === 'healthy';
  return (
    <span className="relative inline-flex h-2.5 w-2.5">
      <span className={cn('absolute inset-0 rounded-full opacity-60 animate-ping', ok ? 'bg-emerald-400' : 'bg-rose-400')} />
      <span className={cn('relative inline-flex h-2.5 w-2.5 rounded-full', ok ? 'bg-emerald-500' : 'bg-rose-500')} />
    </span>
  );
}
