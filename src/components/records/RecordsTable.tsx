import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { StatusBadge } from './StatusBadge';
import { ServiceRecord } from '@/types/service';
import { useService } from '@/context/ServiceContext';
import { MoreHorizontal, Trash2, CheckCircle, Clock } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { format } from 'date-fns';

interface RecordsTableProps {
  records: ServiceRecord[];
}

export function RecordsTable({ records }: RecordsTableProps) {
  const { updateRecord, deleteRecord } = useService();

  if (records.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Reference #</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Service Type</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Staff</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                No records found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Reference #</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Service Type</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Staff</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell>{format(new Date(record.date), 'dd/MM/yyyy')}</TableCell>
              <TableCell className="font-mono text-sm">{record.referenceNumber}</TableCell>
              <TableCell>{record.customer}</TableCell>
              <TableCell>{record.serviceType}</TableCell>
              <TableCell>{record.quantity}</TableCell>
              <TableCell><StatusBadge status={record.status} /></TableCell>
              <TableCell>{record.staff}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => updateRecord(record.id, { status: 'in-progress' })}>
                      <Clock className="mr-2 h-4 w-4" />
                      Set In Progress
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateRecord(record.id, { status: 'completed' })}>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Mark Completed
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => deleteRecord(record.id)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
