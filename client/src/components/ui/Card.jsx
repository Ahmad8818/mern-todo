import { cn } from '../../utils/cn';
export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'glass rounded-2xl shadow-card overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
