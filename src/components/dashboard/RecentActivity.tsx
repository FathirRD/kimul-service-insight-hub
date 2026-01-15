import { useService } from '@/context/ServiceContext';
import { formatDistanceToNow } from 'date-fns';

export function RecentActivity() {
  const { activities } = useService();

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
      
      {activities.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No recent activity</p>
      ) : (
        <div className="mt-4 space-y-3">
          {activities.slice(0, 5).map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 text-sm">
              <div className="flex-1">
                <p className="text-foreground">{activity.description}</p>
                <p className="text-muted-foreground">
                  {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
