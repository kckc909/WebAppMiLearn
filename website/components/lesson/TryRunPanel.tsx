import React, { useState } from 'react';
import { Play, Terminal, X, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface TryRunPanelProps {
  language: string;
  starterCode: string;
  onClose?: () => void;
}

export const TryRunPanel: React.FC<TryRunPanelProps> = ({
  language,
  starterCode,
  onClose,
}) => {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('');

    try {
      // TODO: Integrate with code execution API
      // For now, simulate execution
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock output
      setOutput(`// Đang chạy code...\n// Tính năng này sẽ được tích hợp với code execution service\n\n// Code của bạn:\n${code}\n\n// Output sẽ hiển thị ở đây`);
      
      toast.success('Code đã chạy thành công!');
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      toast.error('Có lỗi xảy ra khi chạy code');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Chạy thử code</h3>
          <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs font-medium rounded">
            {language}
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        )}
      </div>

      {/* Info banner */}
      <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-blue-800">
          Đây là môi trường chạy thử, không tính điểm. Bạn có thể thử nghiệm code thoải mái.
        </p>
      </div>

      {/* Code editor */}
      <div className="p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Code của bạn:
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-64 px-3 py-2 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            spellCheck={false}
          />
        </div>

        {/* Run button */}
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isRunning ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Đang chạy...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Chạy code
            </>
          )}
        </button>

        {/* Output */}
        {output && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kết quả:
            </label>
            <pre className="w-full h-48 px-3 py-2 font-mono text-sm bg-gray-900 text-green-400 rounded-lg overflow-auto">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default TryRunPanel;
