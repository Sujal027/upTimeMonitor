import React, { useEffect } from 'react';
import { AddMonitorForm } from './AddMonitorForm';
import { MonitorCard } from './MonitorCard';
import { useMonitorStore } from '../store/monitorStore';
import { checkWebsite } from '../utils/checkWebsite';
import { useAuthStore } from '../store/authStore';
import { LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

export function Dashboard() {
  const { monitors, updateMonitorStatus, removeMonitor, loadMonitors } = useMonitorStore();
  const { signOut } = useAuthStore();

  useEffect(() => {
    loadMonitors();
  }, [loadMonitors]);

  useEffect(() => {
    const checkMonitors = async () => {
      for (const monitor of monitors) {
        const result = await checkWebsite(monitor.url);
        updateMonitorStatus(
          monitor.id,
          result.isUp ? 'up' : 'down',
          result.responseTime
        );
      }
    };

    // Initial check
    checkMonitors();

    // Check every 3 minutes
    const interval = setInterval(checkMonitors, 180000);

    return () => clearInterval(interval);
  }, [monitors, updateMonitorStatus]);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-100">
              Website Uptime Monitor
            </h1>
            <button
              onClick={handleSignOut}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
          
          <div className="mb-8">
            <AddMonitorForm />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {monitors.map((monitor) => (
              <MonitorCard
                key={monitor.id}
                monitor={monitor}
                onRemove={removeMonitor}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}