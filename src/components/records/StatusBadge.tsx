import { ServiceStatus } from '@/types/service';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: ServiceStatus;
}

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'bg-status-pending/10 text-status-pending',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-status-progress/10 text-status-progress',
  },
  completed: {
    label: 'Completed',
    className: 'bg-status-completed/10 text-status-completed',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", config.className)}>
      {config.label}
    </span>
  );
}
