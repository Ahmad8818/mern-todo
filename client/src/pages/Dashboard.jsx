import { useHealth } from '../hooks/useHealth';
import { Card } from '../components/ui/Card.jsx';
import { StatCard } from '../components/cards/StatCard.jsx';
import { StatusDot } from '../components/ui/StatusDot.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Database, Cloud, Server, Activity, ListTodo, CheckCircle2, Clock, RefreshCw, Gauge } from 'lucide-react';
import { motion } from 'framer-motion';

function ServiceRow({ icon: Icon, name, status, meta }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-200/50 dark:border-slate-800 last:border-0">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
          <Icon className="w-4 h-4 text-slate-600 dark:text-slate-300" />
        </div>
        <div>
          <div className="text-sm font-medium">{name}</div>
          {meta && <div className="text-[11px] text-slate-500">{meta}</div>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <StatusDot status={status} />
        <span className={`text-xs font-semibold uppercase ${status === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
          {status}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data, isLoading, isError, refetch, isFetching } = useHealth();
  const h = data?.data?.data;

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold">System overview</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-1">
            Health <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-slate-500 mt-2 max-w-xl">
            Live status of MongoDB Atlas, Cloudinary, and your API across every environment.
          </p>
        </div>
        <Button variant="secondary" onClick={() => refetch()}>
          <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} /> Refresh
        </Button>
      </motion.div>

      {isLoading && (
        <Card className="p-10 text-center text-slate-500">Checking services…</Card>
      )}

      {isError && (
        <Card className="p-6 border-rose-300/50">
          <div className="flex items-center gap-3 text-rose-500">
            <StatusDot status="down" />
            <span className="font-semibold">API unreachable</span>
          </div>
          <p className="text-sm text-slate-500 mt-2">
            Could not reach <code>{import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}</code>. Is the server running?
          </p>
        </Card>
      )}

      {h && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={ListTodo} label="Total todos" value={h.todos.total} tone="brand" delay={0} />
            <StatCard icon={CheckCircle2} label="Completed" value={h.todos.completed} tone="emerald" delay={0.05} />
            <StatCard icon={Clock} label="Pending" value={h.todos.pending} tone="amber" delay={0.1} />
            <StatCard icon={Gauge} label="API response" value={`${h.api.responseTimeMs}ms`} hint={`Uptime ${Math.floor(h.server.uptimeSec / 60)}m`} tone="fuchsia" delay={0.15} />
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-lg font-semibold">Services</h2>
                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                  Last checked {new Date(h.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <ServiceRow
                icon={Database}
                name="MongoDB Atlas"
                status={h.mongodb.status}
                meta={`${h.mongodb.host || 'no host'} • ${h.mongodb.database || '—'}`}
              />
              <ServiceRow
                icon={Cloud}
                name="Cloudinary"
                status={h.cloudinary.status}
                meta={h.cloudinary.configured ? h.cloudinary.message : 'not configured'}
              />
              <ServiceRow icon={Server} name="Express server" status={h.server.status} meta={`Uptime ${h.server.uptimeSec}s`} />
              <ServiceRow icon={Activity} name="API" status={h.api.status} meta={`${h.api.responseTimeMs}ms response`} />
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold mb-4">Environment</h2>
              <dl className="grid grid-cols-2 gap-y-3 text-sm">
                <dt className="text-slate-500">Node</dt><dd className="font-medium">{h.environment.node}</dd>
                <dt className="text-slate-500">Env</dt><dd className="font-medium uppercase">{h.environment.env}</dd>
                <dt className="text-slate-500">Port</dt><dd className="font-medium">{h.environment.port}</dd>
                <dt className="text-slate-500">API URL</dt>
                <dd className="font-medium truncate">{import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}</dd>
                <dt className="text-slate-500">Mongo readyState</dt>
                <dd className="font-medium">{h.mongodb.readyState}</dd>
                <dt className="text-slate-500">Cloudinary cfg</dt>
                <dd className="font-medium">{h.cloudinary.configured ? 'Yes' : 'No'}</dd>
              </dl>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
