import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useMonitorStore } from '../store/monitorStore';
import { format } from 'date-fns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

export function MonitorDetails() {
  const { id } = useParams<{ id: string }>();
  const monitor = useMonitorStore((state) => state.getMonitor(id!));

  if (!monitor) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-100">Monitor not found</h2>
          <Link to="/" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const responseTimeData = monitor.history.map((h) => ({
    timestamp: format(new Date(h.timestamp), 'HH:mm'),
    responseTime: h.responseTime,
  }));

  const uptimeData = monitor.history.map((h) => ({
    timestamp: format(new Date(h.timestamp), 'HH:mm'),
    status: h.status === 'up' ? 100 : 0,
  }));

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center text-gray-400 hover:text-gray-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </div>

          <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-8 border border-gray-700">
            <h1 className="text-3xl font-bold text-gray-100 mb-4">{monitor.name}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-700 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-400">Status</h3>
                <div className="mt-1 flex items-center">
                  {monitor.status === 'up' ? (
                    <ArrowUpCircle className="w-5 h-5 text-green-400 mr-2" />
                  ) : (
                    <ArrowDownCircle className="w-5 h-5 text-red-400 mr-2" />
                  )}
                  <span className="text-xl font-semibold text-gray-100">
                    {monitor.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-400">Response Time</h3>
                <p className="mt-1 text-xl font-semibold text-gray-100">
                  {monitor.responseTime}ms
                </p>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-400">Uptime</h3>
                <p className="mt-1 text-xl font-semibold text-gray-100">
                  {monitor.uptime.toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold mb-4 text-gray-100">Response Time History</h2>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={responseTimeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="timestamp" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          color: '#F3F4F6'
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="responseTime"
                        stroke="#3B82F6"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4 text-gray-100">Uptime History</h2>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={uptimeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="timestamp" stroke="#9CA3AF" />
                      <YAxis domain={[0, 100]} stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          color: '#F3F4F6'
                        }}
                      />
                      <Area
                        type="stepAfter"
                        dataKey="status"
                        stroke="#10B981"
                        fill="#064E3B"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}