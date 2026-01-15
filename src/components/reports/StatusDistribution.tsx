import { useService } from '@/context/ServiceContext';
import { Progress } from '@/components/ui/progress';

export function StatusDistribution() {
  const { getStats } = useService();
  const stats = getStats();
  const total = stats.total || 1;

  const items = [
    { label: 'Pending', value: stats.pending, color: 'bg-status-pending' },
    { label: 'In Progress', value: stats.inProgress, color: 'bg-status-progress' },
    { label: 'Completed', value: stats.completed, color: 'bg-status-completed' },
  ];

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Status Distribution</h2>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">{item.label}</span>
              <span className="text-muted-foreground">{item.value}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted">
              <div 
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${(item.value / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
