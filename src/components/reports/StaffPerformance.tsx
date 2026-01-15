import { useService } from '@/context/ServiceContext';
import { useMemo } from 'react';

export function StaffPerformance() {
  const { records } = useService();

  const staffStats = useMemo(() => {
    const stats: Record<string, { total: number; completed: number }> = {};
    records.forEach(record => {
      if (!stats[record.staff]) {
        stats[record.staff] = { total: 0, completed: 0 };
      }
      stats[record.staff].total += 1;
      if (record.status === 'completed') {
        stats[record.staff].completed += 1;
      }
    });
    return Object.entries(stats).sort((a, b) => b[1].completed - a[1].completed);
  }, [records]);

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Staff Performance</h2>
      {staffStats.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No data available</p>
      ) : (
        <div className="mt-4 space-y-3">
          {staffStats.map(([staff, data]) => (
            <div key={staff} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{staff}</span>
              <span className="text-sm text-muted-foreground">
                {data.completed}/{data.total} completed
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
