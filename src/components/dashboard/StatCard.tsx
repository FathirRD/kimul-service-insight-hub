import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  variant?: 'default' | 'pending' | 'progress' | 'completed';
}

export function StatCard({ title, value, variant = 'default' }: StatCardProps) {
  const valueColors = {
    default: 'text-foreground',
    pending: 'text-status-pending',
    progress: 'text-status-progress',
    completed: 'text-status-completed',
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className={cn("mt-2 text-3xl font-semibold", valueColors[variant])}>
        {value}
      </p>
    </div>
  );
}
