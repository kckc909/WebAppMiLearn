import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { lessonService } from '../../services/lessonService';

export type QuestionType = 'multiple_choice' | 'true_false' | 'fill_blank' | 'code' | 'short_answer';

export interface Question {
  id: number;
  type: QuestionType;
  question: string;
  points: number;
  explanation?: string;
  config: any; // Type-specific config
}

interface ExamLessonProps {
  lessonId: number;
  userId: number;
  instructions?: string;
  questions: Question[];
  minimumScore?: number;
  timeLimit?: number; // minutes
  allowRetry?: boolean;
  maxAttempts?: number;
  showResultsImmediately?: boolean;
  showCorrectAnswers?: boolean;
  onSubmit?: (answers: Map<number, any>, score: number) => void;
}

export const ExamLesson: React.FC<ExamLessonProps> = ({
  lessonId,
  userId,
  instructions,
  questions,
  minimumScore = 70,
  timeLimit,
  allowRetry = true,
  maxAttempts,
  showResultsImmediately = true,
  showCorrectAnswers = true,
  onSubmit,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<number, any>>(new Map());
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit ? timeLimit * 60 : null); // seconds
  const [showReview, setShowReview] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const answeredCount = answers.size;

  // Timer
  useEffect(() => {
    if (!timeLimit || isSubmitted || timeRemaining === null) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev === null || prev <= 0) {
          clearInterval(timer);
          handleSubmit(); // Auto submit when time's up
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLimit, isSubmitted, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: number, answer: any) => {
    setAnswers(new Map(answers.set(questionId, answer)));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (answers.size < totalQuestions) {
      const unanswered = totalQuestions - answers.size;
      if (!confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài?`)) {
        return;
      }
    }

    try {
      // Convert Map to object for API
      const answersObject: Record<number, any> = {};
      answers.forEach((value, key) => {
        answersObject[key] = value;
      });

      // Calculate time spent
      const timeSpent = timeLimit ? (timeLimit * 60 - (timeRemaining || 0)) : 0;

      // Submit to backend API
      const response = await lessonService.submitExam(
        lessonId,
        userId,
        answersObject,
        timeSpent
      );

      if (response.success) {
        const { data } = response;
        setResults(data);
        setIsSubmitted(true);

        if (showResultsImmediately) {
          if (data.passed) {
            toast.success(`🎉 Đã đạt ${data.score.toFixed(0)}%! Bạn đã pass bài kiểm tra.`);
          } else {
            toast.error(`❌ Điểm: ${data.score.toFixed(0)}%. Cần đạt tối thiểu ${minimumScore}% để pass.`);
          }
        }

        onSubmit?.(answers, data.score);
      }
    } catch (error) {
      console.error('Error submitting exam:', error);
      toast.error('Có lỗi xảy ra khi nộp bài');
    }
  };

  const gradeQuestion = (question: Question, userAnswer: any): boolean => {
    // Mock grading logic - will be replaced with real grading
    if (!userAnswer) return false;

    switch (question.type) {
      case 'multiple_choice':
        const correctAnswers = question.config.correctAnswers || [];
        if (Array.isArray(userAnswer)) {
          return JSON.stringify(userAnswer.sort()) === JSON.stringify(correctAnswers.sort());
        }
        return correctAnswers.includes(userAnswer);

      case 'true_false':
        return userAnswer === question.config.correctAnswer;

      case 'fill_blank':
        // Simple check - case insensitive
        const correctAnswer = question.config.correctAnswers?.[0]?.toLowerCase();
        return userAnswer.toLowerCase().trim() === correctAnswer;

      case 'short_answer':
        // Check if contains required keywords
        const keywords = question.config.keywords || [];
        const answerLower = userAnswer.toLowerCase();
        return keywords.every((kw: string) => answerLower.includes(kw.toLowerCase()));

      default:
        return false;
    }
  };

  const renderQuestion = (question: Question) => {
    const userAnswer = answers.get(question.id);

    switch (question.type) {
      case 'multiple_choice':
        const allowMultiple = question.config.allowMultiple;
        return (
          <div className="space-y-3">
            {question.config.options.map((option: string, idx: number) => (
              <label
                key={idx}
                className="flex items-start gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors border border-gray-200"
              >
                <input
                  type={allowMultiple ? 'checkbox' : 'radio'}
                  name={`question-${question.id}`}
                  value={idx}
                  checked={allowMultiple ? userAnswer?.includes(idx) : userAnswer === idx}
                  onChange={(e) => {
                    if (allowMultiple) {
                      const current = userAnswer || [];
                      const newAnswer = e.target.checked
                        ? [...current, idx]
                        : current.filter((i: number) => i !== idx);
                      handleAnswerChange(question.id, newAnswer);
                    } else {
                      handleAnswerChange(question.id, idx);
                    }
                  }}
                  disabled={isSubmitted}
                  className="mt-1"
                />
                <span className="flex-1 text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'true_false':
        return (
          <div className="flex gap-4">
            <button
              onClick={() => handleAnswerChange(question.id, true)}
              disabled={isSubmitted}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-colors ${
                userAnswer === true
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ✓ Đúng
            </button>
            <button
              onClick={() => handleAnswerChange(question.id, false)}
              disabled={isSubmitted}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-colors ${
                userAnswer === false
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ✗ Sai
            </button>
          </div>
        );

      case 'fill_blank':
      case 'short_answer':
        return (
          <textarea
            value={userAnswer || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            disabled={isSubmitted}
            placeholder="Nhập câu trả lời của bạn..."
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        );

      default:
        return <div className="text-gray-500">Question type not supported yet</div>;
    }
  };

  // Not submitted - show exam
  if (!isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Instructions */}
        {instructions && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-2">📋 Hướng dẫn</h3>
            <p className="text-blue-800 whitespace-pre-wrap">{instructions}</p>
          </div>
        )}

        {/* Exam Info */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Bài kiểm tra</h3>
              <p className="text-sm text-gray-600 mt-1">
                {totalQuestions} câu hỏi • Điểm tối thiểu: {minimumScore}%
              </p>
            </div>
            {timeRemaining !== null && (
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                timeRemaining < 300 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
              }`}>
                <Clock className="w-5 h-5" />
                <span className="font-mono font-semibold text-lg">
                  {formatTime(timeRemaining)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Câu {currentQuestionIndex + 1} / {totalQuestions}
            </span>
            <span className="text-sm text-gray-600">
              Đã trả lời: {answeredCount} / {totalQuestions}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900">
                Câu {currentQuestionIndex + 1}
              </h4>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                {currentQuestion.points} điểm
              </span>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{currentQuestion.question}</p>
          </div>

          {renderQuestion(currentQuestion)}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Câu trước
          </button>

          {currentQuestionIndex === totalQuestions - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Nộp bài
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              Câu tiếp
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Submitted - show results
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Summary */}
      <div className={`rounded-lg border-2 p-8 text-center ${
        results.passed
          ? 'bg-green-50 border-green-500'
          : 'bg-red-50 border-red-500'
      }`}>
        <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
          results.passed ? 'bg-green-100' : 'bg-red-100'
        }">
          {results.passed ? (
            <CheckCircle className="w-10 h-10 text-green-600" />
          ) : (
            <XCircle className="w-10 h-10 text-red-600" />
          )}
        </div>
        <h2 className="text-3xl font-bold mb-2">
          {results.passed ? '🎉 Đã đạt!' : '😔 Chưa đạt'}
        </h2>
        <p className="text-xl font-semibold mb-4">
          Điểm của bạn: {results.score.toFixed(0)}%
        </p>
        <p className="text-gray-600">
          {results.correctAnswers} / {results.totalQuestions} câu đúng •{' '}
          {results.earnedPoints} / {results.totalPoints} điểm
        </p>
        {!results.passed && (
          <p className="text-sm text-gray-600 mt-2">
            Cần đạt tối thiểu {minimumScore}% để pass
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {showCorrectAnswers && (
          <button
            onClick={() => setShowReview(!showReview)}
            className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
          >
            {showReview ? 'Ẩn đáp án' : 'Xem lại câu trả lời'}
          </button>
        )}
        {allowRetry && !results.passed && (
          <button
            onClick={() => {
              setIsSubmitted(false);
              setAnswers(new Map());
              setCurrentQuestionIndex(0);
              setResults(null);
              setTimeRemaining(timeLimit ? timeLimit * 60 : null);
            }}
            className="flex-1 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
          >
            Làm lại
          </button>
        )}
      </div>

      {/* Review */}
      {showReview && showCorrectAnswers && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Xem lại câu trả lời</h3>
          {questions.map((q, idx) => {
            const result = results.results.find((r: any) => r.questionId === q.id);
            return (
              <div
                key={q.id}
                className={`p-6 rounded-lg border-2 ${
                  result.isCorrect
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">Câu {idx + 1}</h4>
                  {result.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <p className="text-gray-700 mb-4">{q.question}</p>
                {q.explanation && (
                  <div className="mt-4 p-4 bg-white rounded border border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-1">Giải thích:</p>
                    <p className="text-sm text-gray-600">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExamLesson;
