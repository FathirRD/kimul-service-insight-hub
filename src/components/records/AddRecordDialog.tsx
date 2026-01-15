import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useService } from '@/context/ServiceContext';
import { ServiceStatus } from '@/types/service';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';

const serviceTypes = ['Repair', 'Maintenance', 'Installation', 'Consultation', 'Other'];
const staffMembers = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'];

export function AddRecordDialog() {
  const { addRecord } = useService();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    serviceType: '',
    quantity: 1,
    status: 'pending' as ServiceStatus,
    staff: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const referenceNumber = `SRV-${Date.now().toString(36).toUpperCase()}`;
    
    addRecord({
      date: format(new Date(), 'yyyy-MM-dd'),
      referenceNumber,
      customer: formData.customer,
      serviceType: formData.serviceType,
      quantity: formData.quantity,
      status: formData.status,
      staff: formData.staff,
    });

    setFormData({
      customer: '',
      serviceType: '',
      quantity: 1,
      status: 'pending',
      staff: '',
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add New Record
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Service Record</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customer">Customer Name</Label>
            <Input
              id="customer"
              value={formData.customer}
              onChange={(e) => setFormData(prev => ({ ...prev, customer: e.target.value }))}
              placeholder="Enter customer name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="serviceType">Service Type</Label>
            <Select
              value={formData.serviceType}
              onValueChange={(value) => setFormData(prev => ({ ...prev, serviceType: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              value={formData.quantity}
              onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as ServiceStatus }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="staff">Assigned Staff</Label>
            <Select
              value={formData.staff}
              onValueChange={(value) => setFormData(prev => ({ ...prev, staff: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select staff member" />
              </SelectTrigger>
              <SelectContent>
                {staffMembers.map(staff => (
                  <SelectItem key={staff} value={staff}>{staff}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Add Record
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
