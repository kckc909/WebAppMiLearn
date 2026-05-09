import React from 'react';
import { AlertCircle, CheckCircle, Lock } from 'lucide-react';
import { LessonType } from './LessonTypeIndicator';

export interface CompletionRequirement {
  type: LessonType;
  canComplete: boolean;
  canProceed: boolean;
  message?: string;
  progress?: number;
}

interface LessonCompletionGateProps {
  requirement: CompletionRequirement;
  onContinue: () => void;
  onMarkComplete?: () => void;
  isMarkingComplete?: boolean;
}

export const LessonCompletionGate: React.FC<LessonCompletionGateProps> = ({
  requirement,
  onContinue,
  onMarkComplete,
  isMarkingComplete = false,
}) => {
  const { type, canComplete, canProceed, message, progress } = requirement;

  // THEORY: Show mark complete button
  if (type === 'THEORY') {
    // If no onMarkComplete (trial access), show enrollment prompt
    if (!onMarkComplete) {
      return (
        <div className="flex flex-col gap-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900 mb-1">
                🎓 Bạn đang học thử miễn phí
              </p>
              <p className="text-sm text-amber-800">
                Đăng ký khóa học để theo dõi tiến độ học tập và nhận chứng chỉ hoàn thành.
              </p>
            </div>
          </div>
          
          <button
            onClick={onContinue}
            className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Tiếp tục học thử
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3">
        {!canProceed && onMarkComplete && (
          <button
            onClick={onMarkComplete}
            disabled={isMarkingComplete}
            className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isMarkingComplete ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Đang xử lý...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Đánh dấu hoàn thành
              </>
            )}
          </button>
        )}
        
        <button
          onClick={onContinue}
          disabled={!canProceed}
          className={`w-full px-6 py-3 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${
            canProceed
              ? 'bg-primary hover:bg-primary-hover text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {canProceed ? 'Tiếp tục' : 'Chưa hoàn thành'}
        </button>
      </div>
    );
  }

  // PRACTICE or EXAM: Show status and conditional continue button
  return (
    <div className="space-y-4">
      {/* Progress indicator */}
      {progress !== undefined && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Tiến độ</span>
            <span className="font-semibold text-gray-900">{progress.toFixed(0)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                type === 'PRACTICE' ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Status message */}
      {message && (
        <div
          className={`flex items-start gap-3 p-4 rounded-lg ${
            canProceed
              ? 'bg-green-50 border border-green-200'
              : 'bg-amber-50 border border-amber-200'
          }`}
        >
          {canProceed ? (
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          )}
          <p
            className={`text-sm ${
              canProceed ? 'text-green-800' : 'text-amber-800'
            }`}
          >
            {message}
          </p>
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={onContinue}
        disabled={!canProceed}
        className={`w-full px-6 py-3 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${
          canProceed
            ? type === 'PRACTICE'
              ? 'bg-green-500 hover:bg-green-600 text-white'
              : 'bg-red-500 hover:bg-red-600 text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {canProceed ? (
          <>
            <CheckCircle className="w-5 h-5" />
            Tiếp tục
          </>
        ) : (
          <>
            <Lock className="w-5 h-5" />
            Chưa hoàn thành
          </>
        )}
      </button>
    </div>
  );
};

export default LessonCompletionGate;
