import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface DataPoint {
  date: string;
  value: number;
  label?: string;
}

interface ProgressChartProps {
  data: DataPoint[];
  title: string;
  color?: string;
  showTrend?: boolean;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({
  data,
  title,
  color = 'primary',
  showTrend = true
}) => {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">{title}</h3>
        <div className="text-center py-8 text-slate-400">
          Chưa có dữ liệu
        </div>
      </div>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  // Calculate trend
  const firstValue = data[0].value;
  const lastValue = data[data.length - 1].value;
  const trend = lastValue - firstValue;
  const trendPercentage = firstValue > 0 ? ((trend / firstValue) * 100).toFixed(1) : '0';

  const colorClasses: Record<string, string> = {
    primary: 'from-blue-500 to-indigo-600',
    success: 'from-emerald-500 to-teal-600',
    warning: 'from-amber-500 to-orange-600',
    danger: 'from-red-500 to-pink-600'
  };

  const gradientClass = colorClasses[color] || colorClasses.primary;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        
        {showTrend && (
          <div className={`flex items-center gap-1 text-sm font-medium ${
            trend >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend >= 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{trend >= 0 ? '+' : ''}{trendPercentage}%</span>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="relative h-48">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-400 pr-2">
          <span>{maxValue}</span>
          <span>{Math.round((maxValue + minValue) / 2)}</span>
          <span>{minValue}</span>
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full flex items-end gap-1">
          {data.map((point, index) => {
            const height = ((point.value - minValue) / range) * 100;
            
            return (
              <div
                key={index}
                className="flex-1 group relative"
              >
                {/* Bar */}
                <div
                  className={`w-full bg-gradient-to-t ${gradientClass} rounded-t transition-all hover:opacity-80 cursor-pointer`}
                  style={{ height: `${height}%` }}
                >
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                    {point.label || point.date}
                    <br />
                    <span className="font-bold">{point.value}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* X-axis */}
        <div className="ml-8 mt-2 flex justify-between text-xs text-slate-400">
          <span>{data[0].date}</span>
          {data.length > 2 && (
            <span>{data[Math.floor(data.length / 2)].date}</span>
          )}
          <span>{data[data.length - 1].date}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-slate-500">Cao nhất</p>
          <p className="text-lg font-bold text-slate-900">{maxValue}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Trung bình</p>
          <p className="text-lg font-bold text-slate-900">
            {Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Thấp nhất</p>
          <p className="text-lg font-bold text-slate-900">{minValue}</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;
