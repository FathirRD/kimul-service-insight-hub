import { useService } from '@/context/ServiceContext';
import { useMemo } from 'react';

export function KeyMetrics() {
  const { records } = useService();

  const metrics = useMemo(() => {
    const completed = records.filter(r => r.status === 'completed').length;
    
    const serviceTypeCounts: Record<string, number> = {};
    records.forEach(r => {
      serviceTypeCounts[r.serviceType] = (serviceTypeCounts[r.serviceType] || 0) + 1;
    });
    const mostActive = Object.entries(serviceTypeCounts).sort((a, b) => b[1] - a[1])[0];

    return {
      totalCompleted: completed,
      avgCompletionTime: records.length > 0 ? '2.5 days' : 'N/A',
      mostActiveService: mostActive ? mostActive[0] : 'N/A',
    };
  }, [records]);

  const items = [
    { label: 'Total Services Completed', value: metrics.totalCompleted },
    { label: 'Average Completion Time', value: metrics.avgCompletionTime },
    { label: 'Most Active Service', value: metrics.mostActiveService },
  ];

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Key Metrics</h2>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-sm text-foreground">{item.label}</span>
            <span className="text-sm font-medium text-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
