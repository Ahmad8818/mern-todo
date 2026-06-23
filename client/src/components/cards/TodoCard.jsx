import { motion } from 'framer-motion';
import { Pencil, Trash2, Check, RotateCcw, Image as ImageIcon } from 'lucide-react';
import { Card } from '../ui/Card.jsx';
import { Badge } from '../ui/Badge.jsx';
import { Button } from '../ui/Button.jsx';
import { formatRelative } from '../../utils/format';

export function TodoCard({ todo, onEdit, onDelete, onToggle }) {
  const done = todo.status === 'completed';
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="group flex flex-col h-full">
        <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
          {todo.image ? (
            <img
              src={todo.image}
              alt={todo.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-slate-400">
              <ImageIcon className="w-10 h-10" />
            </div>
          )}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge tone={todo.priority}>{todo.priority}</Badge>
            <Badge tone={todo.status}>{todo.status}</Badge>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3
            className={`font-display text-lg font-semibold leading-snug ${
              done ? 'line-through text-slate-400' : ''
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
              {todo.description}
            </p>
          )}
          <div className="mt-3 text-[11px] text-slate-500">
            Created {formatRelative(todo.createdAt)}
          </div>
          <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
            <Button
              size="sm"
              variant={done ? 'secondary' : 'success'}
              onClick={() => onToggle(todo)}
              className="flex-1"
            >
              {done ? <RotateCcw className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
              {done ? 'Reopen' : 'Complete'}
            </Button>
            <Button size="icon" variant="ghost" onClick={() => onEdit(todo)} aria-label="Edit">
              <Pencil className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" onClick={() => onDelete(todo)} aria-label="Delete">
              <Trash2 className="w-4 h-4 text-rose-500" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
