import React, { createContext, useContext, useState, useCallback } from 'react';
import { ServiceRecord, Activity, ServiceStatus } from '@/types/service';

interface ServiceContextType {
  records: ServiceRecord[];
  activities: Activity[];
  addRecord: (record: Omit<ServiceRecord, 'id' | 'createdAt'>) => void;
  updateRecord: (id: string, updates: Partial<ServiceRecord>) => void;
  deleteRecord: (id: string) => void;
  getStats: () => {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
  };
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = useState<ServiceRecord[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  const addActivity = useCallback((type: Activity['type'], record: ServiceRecord, description: string) => {
    const activity: Activity = {
      id: crypto.randomUUID(),
      type,
      recordId: record.id,
      customer: record.customer,
      description,
      timestamp: new Date().toISOString(),
    };
    setActivities(prev => [activity, ...prev].slice(0, 20));
  }, []);

  const addRecord = useCallback((record: Omit<ServiceRecord, 'id' | 'createdAt'>) => {
    const newRecord: ServiceRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setRecords(prev => [newRecord, ...prev]);
    addActivity('created', newRecord, `New record created for ${record.customer}`);
  }, [addActivity]);

  const updateRecord = useCallback((id: string, updates: Partial<ServiceRecord>) => {
    setRecords(prev => prev.map(record => {
      if (record.id === id) {
        const updated = { ...record, ...updates };
        if (updates.status === 'completed' && record.status !== 'completed') {
          addActivity('completed', updated, `Service completed for ${record.customer}`);
        } else {
          addActivity('updated', updated, `Record updated for ${record.customer}`);
        }
        return updated;
      }
      return record;
    }));
  }, [addActivity]);

  const deleteRecord = useCallback((id: string) => {
    setRecords(prev => prev.filter(record => record.id !== id));
  }, []);

  const getStats = useCallback(() => {
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'pending').length,
      inProgress: records.filter(r => r.status === 'in-progress').length,
      completed: records.filter(r => r.status === 'completed').length,
    };
  }, [records]);

  return (
    <ServiceContext.Provider value={{ records, activities, addRecord, updateRecord, deleteRecord, getStats }}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useService() {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useService must be used within a ServiceProvider');
  }
  return context;
}
