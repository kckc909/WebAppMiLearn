import React from 'react';
import { BookOpen, Code, CheckCircle } from 'lucide-react';

export type LessonType = 'THEORY' | 'PRACTICE' | 'EXAM';

interface LessonTypeIndicatorProps {
  type: LessonType;
  className?: string;
  showLabel?: boolean;
}

const lessonTypeConfig = {
  THEORY: {
    icon: BookOpen,
    label: 'Lý thuyết',
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-300',
  },
  PRACTICE: {
    icon: Code,
    label: 'Thực hành',
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
    borderColor: 'border-green-300',
  },
  EXAM: {
    icon: CheckCircle,
    label: 'Kiểm tra',
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    borderColor: 'border-red-300',
  },
};

export const LessonTypeIndicator: React.FC<LessonTypeIndicatorProps> = ({
  type,
  className = '',
  showLabel = true,
}) => {
  const config = lessonTypeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${config.bgColor} ${config.textColor} ${config.borderColor} ${className}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {showLabel && <span className="text-xs font-medium">{config.label}</span>}
    </div>
  );
};

export default LessonTypeIndicator;
