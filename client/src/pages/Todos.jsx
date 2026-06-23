import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { Input, Select } from '../components/ui/Input.jsx';
import { TodoCard } from '../components/cards/TodoCard.jsx';
import { TodoCardSkeleton } from '../components/ui/Skeleton.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { TodoModal } from '../components/modals/TodoModal.jsx';
import { ConfirmModal } from '../components/modals/ConfirmModal.jsx';
import { useDebounce } from '../hooks/useDebounce';
import {
  useTodosList,
  useCreateTodo,
  useUpdateTodo,
  usePatchTodo,
  useDeleteTodo,
} from '../hooks/useTodos';

export default function TodosPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search, 350);

  const params = useMemo(
    () => ({
      search: debounced || undefined,
      status: status || undefined,
      priority: priority || undefined,
      sort,
      page,
      limit: 12,
    }),
    [debounced, status, priority, sort, page]
  );

  const { data, isLoading, isFetching } = useTodosList(params);
  const items = data?.data || [];
  const meta = data?.meta;

  const create = useCreateTodo();
  const update = useUpdateTodo();
  const patch = usePatchTodo();
  const remove = useDeleteTodo();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirming, setConfirming] = useState(null);

  const onSubmit = async (values) => {
    if (editing) {
      await update.mutateAsync({ id: editing._id, data: values });
    } else {
      await create.mutateAsync(values);
    }
    setModalOpen(false);
    setEditing(null);
  };

  const onToggle = (t) =>
    patch.mutate({ id: t._id, data: { status: t.status === 'completed' ? 'pending' : 'completed' } });

  const onDelete = async () => {
    await remove.mutateAsync(confirming._id);
    setConfirming(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-brand-500 font-semibold">Workspace</div>
          <h1 className="font-display text-4xl font-bold mt-1">Your Todos</h1>
        </div>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}>
          <Plus className="w-4 h-4" /> New todo
        </Button>
      </div>

      <div className="glass rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search title or description…"
            className="pl-9"
          />
        </div>
        <Select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </Select>
        <Select value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }}>
          <option value="">All priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="-createdAt">Newest</option>
          <option value="createdAt">Oldest</option>
          <option value="title">Title A→Z</option>
          <option value="-title">Title Z→A</option>
          <option value="priority">Priority ↑</option>
          <option value="-priority">Priority ↓</option>
        </Select>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <TodoCardSkeleton key={i} />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No todos yet"
          subtitle="Create your first todo to get started."
          action={<Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" />New todo</Button>}
        />
      ) : (
        <>
          <div className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ${isFetching ? 'opacity-70' : ''}`}>
            <AnimatePresence mode="popLayout">
              {items.map((t) => (
                <TodoCard
                  key={t._id}
                  todo={t}
                  onEdit={(todo) => { setEditing(todo); setModalOpen(true); }}
                  onDelete={(todo) => setConfirming(todo)}
                  onToggle={onToggle}
                />
              ))}
            </AnimatePresence>
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="w-4 h-4" /> Prev
              </Button>
              <span className="text-sm text-slate-500">
                Page {meta.page} / {meta.totalPages}
              </span>
              <Button variant="secondary" size="sm" disabled={page >= meta.totalPages} onClick={() => setPage((p) => p + 1)}>
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </>
      )}

      <TodoModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        todo={editing}
        onSubmit={onSubmit}
        loading={create.isPending || update.isPending}
      />

      <ConfirmModal
        open={!!confirming}
        onClose={() => setConfirming(null)}
        onConfirm={onDelete}
        title="Delete this todo?"
        message={`"${confirming?.title}" will be permanently removed.`}
        loading={remove.isPending}
      />
    </div>
  );
}
