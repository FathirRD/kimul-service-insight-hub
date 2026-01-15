import { MainLayout } from '@/components/layout/MainLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { useService } from '@/context/ServiceContext';

export default function Dashboard() {
  const { getStats } = useService();
  const stats = getStats();

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome to your service tracking system</p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <StatCard title="Total Records" value={stats.total} />
          <StatCard title="Pending" value={stats.pending} variant="pending" />
          <StatCard title="In Progress" value={stats.inProgress} variant="progress" />
          <StatCard title="Completed" value={stats.completed} variant="completed" />
        </div>

        <RecentActivity />
      </div>
    </MainLayout>
  );
}
