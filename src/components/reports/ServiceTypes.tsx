import { useService } from '@/context/ServiceContext';
import { useMemo } from 'react';

export function ServiceTypes() {
  const { records } = useService();

  const serviceTypeStats = useMemo(() => {
    const stats: Record<string, number> = {};
    records.forEach(record => {
      stats[record.serviceType] = (stats[record.serviceType] || 0) + 1;
    });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [records]);

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Service Types</h2>
      {serviceTypeStats.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No data available</p>
      ) : (
        <div className="mt-4 space-y-3">
          {serviceTypeStats.map(([type, count]) => (
            <div key={type} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{type}</span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
