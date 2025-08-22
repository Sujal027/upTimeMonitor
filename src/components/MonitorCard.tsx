import React from 'react';
import { Trash2, ArrowUpCircle, ArrowDownCircle, Clock, ExternalLink } from 'lucide-react';
import { Monitor } from '../types/monitor';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';

interface MonitorCardProps {
  monitor: Monitor;
  onRemove: (id: string) => void;
}

export function MonitorCard({ monitor, onRemove }: MonitorCardProps) {
  const statusColor = {
    up: 'bg-green-900 text-green-300',
    down: 'bg-red-900 text-red-300',
    checking: 'bg-yellow-900 text-yellow-300',
  };

  const StatusIcon = {
    up: ArrowUpCircle,
    down: ArrowDownCircle,
    checking: Clock,
  }[monitor.status];

  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
      <div className="flex justify-between items-start">
        <div>
          <Link 
            to={`/monitor/${monitor.id}`}
            className="text-lg font-semibold text-gray-100 hover:text-blue-400 flex items-center gap-2"
          >
            {monitor.name}
            <ExternalLink className="w-4 h-4" />
          </Link>
          <a
            href={monitor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-blue-400"
          >
            {monitor.url}
          </a>
        </div>
        <button
          onClick={() => onRemove(monitor.id)}
          className="text-gray-400 hover:text-red-400"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-gray-400">Status</div>
          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${statusColor[monitor.status]}`}>
            <StatusIcon className="w-4 h-4 mr-1" />
            {monitor.status.toUpperCase()}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-400">Response Time</div>
          <div className="text-sm font-medium text-gray-200">
            {monitor.responseTime ? `${monitor.responseTime}ms` : 'N/A'}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-400">Uptime</div>
          <div className="text-sm font-medium text-gray-200">{monitor.uptime.toFixed(2)}%</div>
        </div>
        <div>
          <div className="text-sm text-gray-400">Last Checked</div>
          <div className="text-sm font-medium text-gray-200">
            {monitor.lastChecked
              ? formatDistanceToNow(monitor.lastChecked, { addSuffix: true })
              : 'Never'}
          </div>
        </div>
      </div>
    </div>
  );
}