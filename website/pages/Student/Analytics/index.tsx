import React, { useState } from 'react';
import { BarChart3, Clock, BookOpen, Award, Target, TrendingUp } from 'lucide-react';
import { ProgressChart } from '../../../components/analytics/ProgressChart';
import { LearningHeatmap } from '../../../components/analytics/LearningHeatmap';
import { PerformanceMetrics } from '../../../components/analytics/PerformanceMetrics';
import { useAuth } from '../../../contexts/AuthContext';

const AnalyticsPage: React.FC = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Mock data - TODO: Replace with real API calls
  const performanceMetrics = [
    {
      label: 'Tổng thời gian học',
      value: '24.5h',
      change: 12,
      changeLabel: 'So với tháng trước',
      icon: Clock,
      color: 'primary' as const
    },
    {
      label: 'Bài học hoàn thành',
      value: '45',
      change: 8,
      changeLabel: 'Tháng này',
      icon: BookOpen,
      color: 'success' as const
    },
    {
      label: 'Điểm trung bình',
      value: '87%',
      change: 5,
      changeLabel: 'Cải thiện',
      icon: Award,
      color: 'warning' as const
    },
    {
      label: 'Mục tiêu đạt được',
      value: '12/15',
      change: -3,
      changeLabel: 'Cần cố gắng thêm',
      icon: Target,
      color: 'info' as const
    }
  ];

  const progressData = [
    { date: '01/01', value: 65, label: 'Tuần 1' },
    { date: '08/01', value: 72, label: 'Tuần 2' },
    { date: '15/01', value: 68, label: 'Tuần 3' },
    { date: '22/01', value: 78, label: 'Tuần 4' },
    { date: '29/01', value: 85, label: 'Tuần 5' },
    { date: '05/02', value: 82, label: 'Tuần 6' },
    { date: '12/02', value: 90, label: 'Tuần 7' },
    { date: '19/02', value: 87, label: 'Tuần 8' }
  ];

  const xpData = [
    { date: '01/01', value: 120 },
    { date: '08/01', value: 180 },
    { date: '15/01', value: 150 },
    { date: '22/01', value: 220 },
    { date: '29/01', value: 280 },
    { date: '05/02', value: 250 },
    { date: '12/02', value: 320 },
    { date: '19/02', value: 300 }
  ];

  // Generate heatmap data for last 12 weeks
  const generateHeatmapData = () => {
    const data = [];
    const today = new Date();
    
    for (let i = 83; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Random activity level (0-4)
      const value = Math.random() > 0.3 ? Math.floor(Math.random() * 5) : 0;
      
      data.push({
        date: date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
        value,
        label: value > 0 ? `${value * 25}% hoạt động` : 'Không hoạt động'
      });
    }
    
    return data;
  };

  const heatmapData = generateHeatmapData();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Phân tích học tập</h1>
          <p className="text-slate-600 mt-1">
            Theo dõi tiến độ và hiệu suất học tập của bạn
          </p>
        </div>

        {/* Time Range Filter */}
        <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 p-1">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`
                px-4 py-2 rounded-md text-sm font-medium transition-colors
                ${timeRange === range
                  ? 'bg-primary text-white'
                  : 'text-slate-600 hover:bg-slate-50'
                }
              `}
            >
              {range === 'week' && 'Tuần'}
              {range === 'month' && 'Tháng'}
              {range === 'year' && 'Năm'}
            </button>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <PerformanceMetrics metrics={performanceMetrics} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressChart
          data={progressData}
          title="Tiến độ học tập"
          color="primary"
        />

        <ProgressChart
          data={xpData}
          title="XP kiếm được"
          color="success"
        />
      </div>

      {/* Learning Heatmap */}
      <LearningHeatmap
        data={heatmapData}
        title="Hoạt động học tập"
        weeks={12}
      />

      {/* Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Nhận xét về tiến độ</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Bạn đang duy trì tốc độ học tập ổn định với <strong>24.5 giờ</strong> trong tháng này</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>Điểm số của bạn đã cải thiện <strong>5%</strong> so với tháng trước</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">!</span>
                <span>Bạn còn <strong>3 mục tiêu</strong> chưa hoàn thành. Hãy cố gắng thêm!</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">→</span>
                <span>Gợi ý: Học vào buổi sáng giúp bạn tập trung tốt hơn dựa trên pattern của bạn</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Course Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          Hiệu suất theo khóa học
        </h3>

        <div className="space-y-4">
          {[
            { name: 'JavaScript Fundamentals', progress: 85, score: 92, time: '8.5h' },
            { name: 'React Advanced', progress: 65, score: 88, time: '6.2h' },
            { name: 'Node.js Backend', progress: 45, score: 85, time: '5.8h' },
            { name: 'TypeScript Basics', progress: 30, score: 90, time: '4.0h' }
          ].map((course, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-900">{course.name}</span>
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span>Điểm: <strong>{course.score}%</strong></span>
                  <span>Thời gian: <strong>{course.time}</strong></span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-slate-600 w-12 text-right">
                  {course.progress}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
