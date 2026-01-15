export type ServiceStatus = 'pending' | 'in-progress' | 'completed';

export interface ServiceRecord {
  id: string;
  date: string;
  referenceNumber: string;
  customer: string;
  serviceType: string;
  quantity: number;
  status: ServiceStatus;
  staff: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'created' | 'updated' | 'completed';
  recordId: string;
  customer: string;
  description: string;
  timestamp: string;
}
