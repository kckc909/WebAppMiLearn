import React from 'react';
import { Target, CheckCircle2, Circle, Star, Loader2, BookOpen, Clock, Trophy } from 'lucide-react';
import { useDailyGoals } from '../../hooks/useGamification';

interface DailyGoal {
  id: number;
  title: string;
  description: string;
  progress: number;
  target: number;
  xpReward: number;
  isCompleted: boolean;
  type: string;
}

interface DailyGoalsProps {
  goals?: DailyGoal[];
  onGoalClick?: (goal: DailyGoal) => void;
  useRealData?: boolean; // If true, fetch from API; if false, use props
}

export const DailyGoals: React.FC<DailyGoalsProps> = ({
  goals: propGoals,
  onGoalClick,
  useRealData = true
}) => {
  const { goals: apiGoals, loading, error } = useDailyGoals();

  // Use real data if available and useRealData is true, otherwise use props
  const goals = useRealData && apiGoals ? apiGoals : (propGoals || []);

  // Map goal type to icon
  const getGoalIcon = (type: string) => {
    switch (type) {
      case 'LESSON_COMPLETION':
      case 'COMPLETE_LESSONS':
        return <BookOpen className="w-5 h-5 text-primary" />;
      case 'STUDY_TIME':
      case 'STUDY_MINUTES':
        return <Clock className="w-5 h-5 text-purple-600" />;
      case 'QUIZ_COMPLETION':
      case 'COMPLETE_QUIZZES':
        return <Target className="w-5 h-5 text-emerald-600" />;
      case 'COURSE_COMPLETION':
        return <Trophy className="w-5 h-5 text-amber-600" />;
      default:
        return <Star className="w-5 h-5 text-blue-600" />;
    }
  };

  if (useRealData && loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (useRealData && error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="text-center py-8">
          <Circle className="w-12 h-12 text-red-300 mx-auto mb-3" />
          <p className="text-red-600 text-sm">Không thể tải mục tiêu</p>
        </div>
      </div>
    );
  }

  const completedCount = goals.filter(g => g.isCompleted).length;
  const totalXP = goals.reduce((sum, g) => sum + (g.isCompleted ? g.xpReward : 0), 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-blue-600 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Mục tiêu hàng ngày</h3>
            <p className="text-sm text-slate-600">
              {completedCount}/{goals.length} hoàn thành
            </p>
          </div>
        </div>
        
        {totalXP > 0 && (
          <div className="flex items-center gap-1 px-3 py-1 bg-amber-100 rounded-full">
            <Star className="w-4 h-4 text-amber-600 fill-current" />
            <span className="text-sm font-bold text-amber-700">+{totalXP} XP</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {goals.map((goal) => {
          const progressPercentage = Math.min((goal.progress / goal.target) * 100, 100);
          
          return (
            <div
              key={goal.id}
              onClick={() => onGoalClick?.(goal)}
              className={`
                p-4 rounded-lg border transition-all
                ${goal.isCompleted
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-slate-50 border-slate-200 hover:border-primary hover:shadow-sm'
                }
                ${onGoalClick ? 'cursor-pointer' : ''}
              `}
            >
              <div className="flex items-start gap-3">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                  ${goal.isCompleted ? 'bg-emerald-100' : 'bg-white'}
                `}>
                  {goal.isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    getGoalIcon(goal.type)
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className={`font-semibold ${goal.isCompleted ? 'text-emerald-900 line-through' : 'text-slate-900'}`}>
                        {goal.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {goal.description}
                      </p>
                    </div>
                    
                    {!goal.isCompleted && (
                      <div className="flex items-center gap-1 text-amber-600 flex-shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-bold">+{goal.xpReward}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            goal.isCompleted
                              ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                              : 'bg-gradient-to-r from-primary to-blue-500'
                          }`}
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 flex-shrink-0">
                      {goal.progress}/{goal.target}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {goals.length === 0 && (
        <div className="text-center py-8">
          <Circle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600">Chưa có mục tiêu nào</p>
        </div>
      )}

      {completedCount === goals.length && goals.length > 0 && (
        <div className="mt-4 p-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg text-white text-center">
          <p className="font-bold mb-1">🎉 Hoàn thành tất cả mục tiêu!</p>
          <p className="text-sm text-emerald-100">Bạn đã nhận được {totalXP} XP hôm nay</p>
        </div>
      )}
    </div>
  );
};

export default DailyGoals;
