export interface ActivityLog {
  id: number;
  action: string;
  recipient: string;
  type: string;
  date: string;
  hash: string;
  status: 'Committed' | 'Revoked' | 'Pending';
}

export interface WorkerFormData {
  workerName: string;
  workerId: string;
  credentialType: string;
  startDate: string;
  endDate: string;
  skills: string[];
  rating: string;
  comments: string;
  files: File[];
}

export interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  id: string;
  active: boolean;
  onClick: (id: string) => void;
}
