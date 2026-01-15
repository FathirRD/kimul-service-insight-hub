import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AddRecordDialog } from '@/components/records/AddRecordDialog';
import { RecordsTable } from '@/components/records/RecordsTable';
import { useService } from '@/context/ServiceContext';
import { ServiceStatus } from '@/types/service';
import { Calendar } from 'lucide-react';

export default function Records() {
  const { records } = useService();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ServiceStatus | 'all'>('all');
  const [dateFilter, setDateFilter] = useState('');

  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const matchesSearch = search === '' || 
        record.customer.toLowerCase().includes(search.toLowerCase()) ||
        record.referenceNumber.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
      
      const matchesDate = dateFilter === '' || record.date === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [records, search, statusFilter, dateFilter]);

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Service Records</h1>
            <p className="text-muted-foreground">Manage all service records</p>
          </div>
          <AddRecordDialog />
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Search</label>
              <Input
                placeholder="Search by customer, reference..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Status</label>
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ServiceStatus | 'all')}>
                <SelectTrigger>
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date</label>
              <div className="relative">
                <Input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
          </div>
        </div>

        <RecordsTable records={filteredRecords} />
      </div>
    </MainLayout>
  );
}
