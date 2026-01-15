import { MainLayout } from '@/components/layout/MainLayout';
import { StatusDistribution } from '@/components/reports/StatusDistribution';
import { ServiceTypes } from '@/components/reports/ServiceTypes';
import { StaffPerformance } from '@/components/reports/StaffPerformance';
import { KeyMetrics } from '@/components/reports/KeyMetrics';

export default function Reports() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Summary statistics and insights</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <StatusDistribution />
          <ServiceTypes />
          <StaffPerformance />
          <KeyMetrics />
        </div>
      </div>
    </MainLayout>
  );
}
