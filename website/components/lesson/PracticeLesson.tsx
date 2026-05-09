import React, { useState } from 'react';
import { Play, CheckCircle, XCircle, Code, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import toast from 'react-hot-toast';
import { lessonService } from '../../services/lessonService';

interface TestCase {
  id: number;
  input: any;
  expectedOutput: any;
  isVisible: boolean;
  points: number;
}

interface TestResult {
  testId: number;
  passed: boolean;
  input: any;
  expectedOutput: any;
  actualOutput: any;
  executionTime?: number;
  error?: string;
}

interface PracticeLessonProps {
  lessonId: number;
  userId: number;
  theoryContent: string;
  problemDescription: string;
  language: string;
  starterCode: string;
  testCases: TestCase[];
  minimumScore?: number;
  allowRetry?: boolean;
  showSolution?: boolean;
  solutionCode?: string;
  onSubmit?: (code: string, results: TestResult[]) => void;
}

export const PracticeLesson: React.FC<PracticeLessonProps> = ({
  lessonId,
  userId,
  theoryContent,
  problemDescription,
  language,
  starterCode,
  testCases,
  minimumScore = 100,
  allowRetry = true,
  showSolution = false,
  solutionCode,
  onSubmit,
}) => {
  const [code, setCode] = useState(starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [showSolutionCode, setShowSolutionCode] = useState(false);

  const visibleTestCases = testCases.filter(tc => tc.isVisible);
  const hiddenTestCasesCount = testCases.length - visibleTestCases.length;

  const runTests = async (isSubmission: boolean = false) => {
    if (isSubmission) {
      setIsSubmitting(true);
    } else {
      setIsRunning(true);
    }
    setShowResults(false);

    try {
      if (isSubmission) {
        // Submit to backend API
        const response = await lessonService.submitPractice(
          lessonId,
          userId,
          code,
          language
        );

        if (response.success) {
          const { data } = response;
          setTestResults(data.testResults);
          setShowResults(true);

          if (data.passed) {
            toast.success(`🎉 Đã pass ${data.passedTests}/${data.totalTests} test cases! Điểm: ${data.score.toFixed(0)}%`);
            onSubmit?.(code, data.testResults);
          } else {
            toast.error(`❌ Chỉ pass ${data.passedTests}/${data.totalTests} test cases. Cần đạt tối thiểu ${minimumScore}%`);
          }
        }
      } else {
        // Just run tests locally (mock for now)
        await new Promise(resolve => setTimeout(resolve, 1000));

        const results: TestResult[] = testCases.map(tc => ({
          testId: tc.id,
          passed: Math.random() > 0.3,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: tc.expectedOutput,
          executionTime: Math.random() * 100,
        }));

        setTestResults(results);
        setShowResults(true);
        toast.success(`Đã chạy ${testCases.length} test cases`);
      }
    } catch (error) {
      console.error('Error running tests:', error);
      toast.error('Có lỗi xảy ra khi chạy code');
    } finally {
      setIsRunning(false);
      setIsSubmitting(false);
    }
  };

  const handleRun = () => runTests(false);
  const handleSubmit = () => runTests(true);

  const passedTests = testResults.filter(r => r.passed).length;
  const totalTests = testResults.length;
  const score = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Theory Section */}
      {theoryContent && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📚 Lý thuyết</h3>
          <div className="prose prose-slate max-w-none">
            <ReactMarkdown>{theoryContent}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Problem Description */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💻 Bài tập thực hành</h3>
        <div className="prose prose-slate max-w-none">
          <ReactMarkdown>{problemDescription}</ReactMarkdown>
        </div>
      </div>

      {/* Test Cases Preview */}
      {visibleTestCases.length > 0 && (
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
          <h4 className="font-semibold text-blue-900 mb-3">📋 Test cases mẫu:</h4>
          <div className="space-y-2">
            {visibleTestCases.map((tc, idx) => (
              <div key={tc.id} className="bg-white rounded p-3 text-sm">
                <div className="font-medium text-gray-700 mb-1">Test case {idx + 1}:</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600">Input:</span>
                    <pre className="mt-1 text-xs bg-gray-50 p-2 rounded">
                      {JSON.stringify(tc.input, null, 2)}
                    </pre>
                  </div>
                  <div>
                    <span className="text-gray-600">Expected Output:</span>
                    <pre className="mt-1 text-xs bg-gray-50 p-2 rounded">
                      {JSON.stringify(tc.expectedOutput, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {hiddenTestCasesCount > 0 && (
            <p className="text-sm text-blue-700 mt-3">
              🔒 Còn {hiddenTestCasesCount} test cases ẩn sẽ được chạy khi nộp bài
            </p>
          )}
        </div>
      )}

      {/* Code Editor */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-gray-600" />
            <h4 className="font-semibold text-gray-900">Code của bạn</h4>
            <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs font-medium rounded">
              {language}
            </span>
          </div>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-96 px-4 py-3 font-mono text-sm border-0 focus:ring-0 resize-none"
          spellCheck={false}
          placeholder="// Viết code của bạn ở đây..."
        />

        <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-t border-gray-200">
          <button
            onClick={handleRun}
            disabled={isRunning || isSubmitting}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang chạy...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Chạy thử
              </>
            )}
          </button>

          <button
            onClick={handleSubmit}
            disabled={isRunning || isSubmitting}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang nộp...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Nộp bài
              </>
            )}
          </button>

          {showSolution && solutionCode && (
            <button
              onClick={() => setShowSolutionCode(!showSolutionCode)}
              className="ml-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
            >
              {showSolutionCode ? 'Ẩn đáp án' : 'Xem đáp án'}
            </button>
          )}
        </div>
      </div>

      {/* Test Results */}
      {showResults && testResults.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Kết quả test</h4>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {passedTests}/{totalTests}
              </div>
              <div className="text-sm text-gray-600">
                {score.toFixed(0)}% test cases passed
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {testResults.map((result, idx) => (
              <div
                key={result.testId}
                className={`p-4 rounded-lg border ${
                  result.passed
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {result.passed ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span className="font-semibold">
                      Test case {idx + 1}
                    </span>
                  </div>
                  {result.executionTime && (
                    <span className="text-xs text-gray-600">
                      {result.executionTime.toFixed(2)}ms
                    </span>
                  )}
                </div>

                {!result.passed && (
                  <div className="mt-3 space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Input:</span>
                      <pre className="mt-1 text-xs bg-white p-2 rounded">
                        {JSON.stringify(result.input, null, 2)}
                      </pre>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Expected:</span>
                      <pre className="mt-1 text-xs bg-white p-2 rounded">
                        {JSON.stringify(result.expectedOutput, null, 2)}
                      </pre>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Got:</span>
                      <pre className="mt-1 text-xs bg-white p-2 rounded">
                        {JSON.stringify(result.actualOutput, null, 2)}
                      </pre>
                    </div>
                    {result.error && (
                      <div>
                        <span className="font-medium text-red-700">Error:</span>
                        <pre className="mt-1 text-xs bg-white p-2 rounded text-red-600">
                          {result.error}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Solution */}
      {showSolutionCode && solutionCode && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">✅ Đáp án</h4>
          <SyntaxHighlighter
            language={language}
            style={vscDarkPlus}
            customStyle={{ borderRadius: '0.5rem' }}
          >
            {solutionCode}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
};

export default PracticeLesson;
