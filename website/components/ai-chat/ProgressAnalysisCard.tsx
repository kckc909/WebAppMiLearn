import React from 'react';
import { TrendingUp, Target, Award, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface ProgressData {
  courseName?: string;
  completionPercentage: number;
  lessonsCompleted: number;
  totalLessons: number;
  timeSpent?: number;
  averageScore?: number;
  strengths?: string[];
  improvements?: string[];
  nextSteps?: string[];
}

interface ProgressAnalysisCardProps {
  data: ProgressData;
}

export const ProgressAnalysisCard: React.FC<ProgressAnalysisCardProps> = ({ data }) => {
  const formatTime = (minutes?: number) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-4">
      {/* Header */}
      {data.courseName && (
        <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h4 className="font-semibold text-slate-900">{data.courseName}</h4>
        </div>
      )}

      {/* Progress Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-slate-600">Tiến độ</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {data.completionPercentage}%
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {data.lessonsCompleted}/{data.totalLessons} bài học
          </p>
        </div>

        {data.timeSpent !== undefined && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-slate-600">Thời gian</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">
              {formatTime(data.timeSpent)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Đã học
            </p>
          </div>
        )}

        {data.averageScore !== undefined && (
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-slate-600">Điểm TB</span>
            </div>
            <p className="text-2xl font-bold text-emerald-600">
              {data.averageScore}%
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Kết quả tốt
            </p>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Hoàn thành</span>
          <span className="text-sm font-bold text-primary">{data.completionPercentage}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary to-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${data.completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Strengths */}
      {data.strengths && data.strengths.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <h5 className="text-sm font-semibold text-slate-900">Điểm mạnh</h5>
          </div>
          <ul className="space-y-1">
            {data.strengths.map((strength, index) => (
              <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Areas for Improvement */}
      {data.improvements && data.improvements.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-orange-600" />
            <h5 className="text-sm font-semibold text-slate-900">Cần cải thiện</h5>
          </div>
          <ul className="space-y-1">
            {data.improvements.map((improvement, index) => (
              <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">!</span>
                <span>{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Next Steps */}
      {data.nextSteps && data.nextSteps.length > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-blue-600" />
            <h5 className="text-sm font-semibold text-blue-900">Bước tiếp theo</h5>
          </div>
          <ul className="space-y-1">
            {data.nextSteps.map((step, index) => (
              <li key={index} className="text-sm text-blue-800 flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">→</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProgressAnalysisCard;
