export interface Monitor {
  id: string;
  url: string;
  name: string;
  status: 'up' | 'down' | 'checking';
  lastChecked: Date | null;
  responseTime: number | null;
  uptime: number;
  history: MonitorHistory[];
  userId: string;
}

export interface MonitorHistory {
  timestamp: Date;
  status: 'up' | 'down';
  responseTime: number;
}