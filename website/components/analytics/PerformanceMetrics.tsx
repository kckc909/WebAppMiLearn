import React from 'react';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';

interface Metric {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

interface PerformanceMetricsProps {
  metrics: Metric[];
}

export const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({ metrics }) => {
  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    primary: {
      bg: 'from-blue-50 to-indigo-50',
      text: 'text-blue-600',
      border: 'border-blue-200'
    },
    success: {
      bg: 'from-emerald-50 to-teal-50',
      text: 'text-emerald-600',
      border: 'border-emerald-200'
    },
    warning: {
      bg: 'from-amber-50 to-orange-50',
      text: 'text-amber-600',
      border: 'border-amber-200'
    },
    danger: {
      bg: 'from-red-50 to-pink-50',
      text: 'text-red-600',
      border: 'border-red-200'
    },
    info: {
      bg: 'from-purple-50 to-pink-50',
      text: 'text-purple-600',
      border: 'border-purple-200'
    }
  };

  const getTrendIcon = (change?: number) => {
    if (change === undefined || change === 0) return Minus;
    return change > 0 ? TrendingUp : TrendingDown;
  };

  const getTrendColor = (change?: number) => {
    if (change === undefined || change === 0) return 'text-slate-400';
    return change > 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const TrendIcon = getTrendIcon(metric.change);
        const colors = colorClasses[metric.color || 'primary'];

        return (
          <div
            key={index}
            className={`
              bg-gradient-to-br ${colors.bg}
              border ${colors.border}
              rounded-xl p-6
              transition-all hover:shadow-lg
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-white flex items-center justify-center ${colors.text}`}>
                <Icon className="w-6 h-6" />
              </div>

              {metric.change !== undefined && (
                <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor(metric.change)}`}>
                  <TrendIcon className="w-4 h-4" />
                  <span>{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                </div>
              )}
            </div>

            <div>
              <p className="text-3xl font-bold text-slate-900 mb-1">
                {metric.value}
              </p>
              <p className="text-sm text-slate-600">
                {metric.label}
              </p>
              {metric.changeLabel && (
                <p className="text-xs text-slate-500 mt-1">
                  {metric.changeLabel}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PerformanceMetrics;
