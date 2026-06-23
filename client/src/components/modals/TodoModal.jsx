import { Modal } from './Modal.jsx';
import { TodoForm } from '../forms/TodoForm.jsx';

export function TodoModal({ open, onClose, todo, onSubmit, loading }) {
  return (
    <Modal open={open} onClose={onClose} title={todo ? 'Edit Todo' : 'New Todo'}>
      <TodoForm
        defaultValues={todo || undefined}
        onSubmit={onSubmit}
        submitLabel={todo ? 'Save changes' : 'Create todo'}
        loading={loading}
      />
    </Modal>
  );
}
