import React from 'react';
import { Bot, User, Copy, ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { useState } from 'react';

interface ChatMessageProps {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  data?: any; // For rich content like course cards
  suggestions?: string[];
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  role,
  content,
  timestamp,
  data,
  suggestions
}) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedback = (type: 'up' | 'down') => {
    setFeedback(type);
    // TODO: Send feedback to backend
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`flex gap-3 ${role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
        ${role === 'user' 
          ? 'bg-gradient-to-r from-primary to-indigo-600' 
          : 'bg-gradient-to-r from-purple-500 to-pink-600'
        }
      `}>
        {role === 'user' ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-[80%] ${role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
        <div className={`
          px-4 py-3 rounded-2xl
          ${role === 'user'
            ? 'bg-gradient-to-r from-primary to-indigo-600 text-white'
            : 'bg-slate-100 text-slate-900'
          }
        `}>
          <p className="text-sm whitespace-pre-wrap break-words">{content}</p>
        </div>

        {/* Timestamp */}
        <span className="text-xs text-slate-500 px-2">
          {formatTime(timestamp)}
        </span>

        {/* Quick Suggestions (only for assistant) */}
        {role === 'assistant' && suggestions && suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-full hover:border-primary hover:text-primary transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {/* Actions (only for assistant) */}
        {role === 'assistant' && (
          <div className="flex items-center gap-2 px-2">
            <button
              onClick={handleCopy}
              className="p-1 hover:bg-slate-100 rounded transition-colors"
              title="Copy message"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400" />
              )}
            </button>

            <button
              onClick={() => handleFeedback('up')}
              className={`p-1 hover:bg-slate-100 rounded transition-colors ${
                feedback === 'up' ? 'text-green-600' : 'text-slate-400'
              }`}
              title="Helpful"
            >
              <ThumbsUp className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleFeedback('down')}
              className={`p-1 hover:bg-slate-100 rounded transition-colors ${
                feedback === 'down' ? 'text-red-600' : 'text-slate-400'
              }`}
              title="Not helpful"
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
