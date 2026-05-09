import { LessonType } from '../components/lesson/LessonTypeIndicator';
import { CompletionRequirement } from '../components/lesson/LessonCompletionGate';

export interface LessonAccessCheck {
  canAccess: boolean;
  reason?: 'locked' | 'preview_only' | 'enrollment_required';
  previousLessonRequired?: number;
}

export interface UserActivity {
  isCompleted?: boolean;
  testResults?: Array<{ passed: boolean }>;
  examScore?: number;
  hasSubmitted?: boolean;
}

export interface LessonConfig {
  lessonType: LessonType;
  practiceConfig?: {
    testCases: any[];
    minimumScore?: number;
  };
  examConfig?: {
    minimumScore?: number;
  };
}

/**
 * Check if user can access a lesson
 */
export const checkLessonAccess = (
  lessonOrderIndex: number,
  previousLessonCompleted: boolean
): LessonAccessCheck => {
  // First lesson is always accessible
  if (lessonOrderIndex === 0) {
    return { canAccess: true };
  }

  // Check if previous lesson is completed
  if (!previousLessonCompleted) {
    return {
      canAccess: false,
      reason: 'locked',
    };
  }

  return { canAccess: true };
};

/**
 * Check completion requirement based on lesson type
 */
export const checkCompletionRequirement = (
  lesson: LessonConfig,
  userActivity: UserActivity
): CompletionRequirement => {
  const { lessonType } = lesson;

  switch (lessonType) {
    case 'THEORY':
      // Can complete anytime by marking as complete
      return {
        type: 'THEORY',
        canComplete: true,
        canProceed: userActivity.isCompleted || false,
        message: userActivity.isCompleted
          ? '✅ Đã hoàn thành! Có thể tiếp tục.'
          : "💡 Nhấn 'Đánh dấu hoàn thành' để tiếp tục",
      };

    case 'PRACTICE': {
      // Must pass all test cases
      const passedTests =
        userActivity.testResults?.filter((t) => t.passed).length || 0;
      const totalTests = lesson.practiceConfig?.testCases?.length || 0;
      const practiceScore = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;
      const minimumScore = lesson.practiceConfig?.minimumScore || 100;
      const practicePassed = practiceScore >= minimumScore;

      return {
        type: 'PRACTICE',
        canComplete: practicePassed,
        canProceed: practicePassed,
        message: practicePassed
          ? '🎉 Đã pass tất cả test cases! Có thể tiếp tục.'
          : `⚠️ Đã pass ${passedTests}/${totalTests} test cases. Cần pass tất cả để tiếp tục.`,
        progress: practiceScore,
      };
    }

    case 'EXAM': {
      // Must achieve minimum score
      const examScore = userActivity.examScore || 0;
      const minScore = lesson.examConfig?.minimumScore || 70;
      const examPassed = examScore >= minScore;

      return {
        type: 'EXAM',
        canComplete: examPassed,
        canProceed: examPassed,
        message: examPassed
          ? `🎉 Đã đạt ${examScore}%! Có thể tiếp tục.`
          : `❌ Điểm hiện tại: ${examScore}%. Cần đạt tối thiểu ${minScore}% để tiếp tục.`,
        progress: examScore,
      };
    }

    default:
      return {
        type: 'THEORY',
        canComplete: true,
        canProceed: true,
      };
  }
};

/**
 * Get toast message for navigation attempt
 */
export const getNavigationToast = (
  lessonType: LessonType,
  canProceed: boolean,
  details?: { score?: number; minScore?: number; passed?: number; total?: number }
): { type: 'success' | 'error' | 'warning'; message: string } => {
  if (canProceed) {
    return {
      type: 'success',
      message: '✅ Đã hoàn thành bài học!',
    };
  }

  switch (lessonType) {
    case 'THEORY':
      return {
        type: 'warning',
        message: "💡 Vui lòng đánh dấu hoàn thành bài học trước khi tiếp tục",
      };

    case 'PRACTICE':
      if (details?.passed !== undefined && details?.total !== undefined) {
        return {
          type: 'error',
          message: `❌ Đã pass ${details.passed}/${details.total} test cases. Cần pass tất cả để tiếp tục.`,
        };
      }
      return {
        type: 'error',
        message: '❌ Cần pass tất cả test cases để tiếp tục',
      };

    case 'EXAM':
      if (details?.score !== undefined && details?.minScore !== undefined) {
        return {
          type: 'error',
          message: `❌ Điểm hiện tại: ${details.score}%. Cần đạt tối thiểu ${details.minScore}% để tiếp tục.`,
        };
      }
      return {
        type: 'error',
        message: '❌ Cần đạt điểm tối thiểu để tiếp tục',
      };

    default:
      return {
        type: 'error',
        message: 'Chưa hoàn thành bài học',
      };
  }
};
