import React, { useState } from 'react';
import { Code, ChevronDown, ChevronUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import TryRunPanel from './TryRunPanel';

interface TheoryLessonProps {
  content: string;
  blocks?: any[];
  enableTryRun?: boolean;
  tryRunConfig?: {
    language: string;
    starterCode: string;
  };
}

export const TheoryLesson: React.FC<TheoryLessonProps> = ({
  content,
  blocks = [],
  enableTryRun = false,
  tryRunConfig,
}) => {
  const [showTryRun, setShowTryRun] = useState(false);

  return (
    <div className="space-y-6">
      {/* Main content */}
      <div className="prose prose-slate max-w-none">
        <ReactMarkdown
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              const language = match ? match[1] : '';

              return !inline && match ? (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={language}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {/* Render blocks if provided */}
      {blocks.length > 0 && (
        <div className="space-y-4">
          {blocks.map((block, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              {/* Block rendering logic will be added here */}
              <pre className="text-sm text-gray-600">
                {JSON.stringify(block, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* Try-run section */}
      {enableTryRun && tryRunConfig && (
        <div className="border-t border-gray-200 pt-6">
          <button
            onClick={() => setShowTryRun(!showTryRun)}
            className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-green-50 to-blue-50 hover:from-green-100 hover:to-blue-100 border border-green-200 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">
                  Chạy thử code
                </h3>
                <p className="text-sm text-gray-600">
                  Thử nghiệm code ngay trong bài học (không tính điểm)
                </p>
              </div>
            </div>
            {showTryRun ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {showTryRun && (
            <div className="mt-4">
              <TryRunPanel
                language={tryRunConfig.language}
                starterCode={tryRunConfig.starterCode}
                onClose={() => setShowTryRun(false)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TheoryLesson;
