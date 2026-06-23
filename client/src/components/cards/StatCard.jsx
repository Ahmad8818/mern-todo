import { motion } from 'framer-motion';
import { Card } from '../ui/Card.jsx';
import { cn } from '../../utils/cn';

export function StatCard({ icon: Icon, label, value, hint, tone = 'brand', delay = 0 }) {
  const tones = {
    brand: 'from-brand-500/20 to-brand-500/0 text-brand-500',
    emerald: 'from-emerald-500/20 to-emerald-500/0 text-emerald-500',
    amber: 'from-amber-500/20 to-amber-500/0 text-amber-500',
    fuchsia: 'from-fuchsia-500/20 to-fuchsia-500/0 text-fuchsia-500',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="p-5 relative">
        <div className={cn('absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl bg-gradient-to-br', tones[tone])} />
        <div className="relative flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-500">{label}</div>
            <div className="mt-1 font-display text-3xl font-bold">{value}</div>
            {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
          </div>
          {Icon && (
            <div className={cn('p-2 rounded-xl bg-gradient-to-br', tones[tone])}>
              <Icon className="w-5 h-5" />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
