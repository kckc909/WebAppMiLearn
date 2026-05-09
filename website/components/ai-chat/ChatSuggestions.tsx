import React from 'react';
import { Lightbulb, BookOpen, TrendingUp, Target, HelpCircle } from 'lucide-react';

interface Suggestion {
  id: string;
  text: string;
  icon?: React.ReactNode;
  category?: string;
}

interface ChatSuggestionsProps {
  suggestions: Suggestion[];
  onSelect: (suggestion: Suggestion) => void;
}

const defaultSuggestions: Suggestion[] = [
  {
    id: '1',
    text: 'Giúp tôi tìm khóa học phù hợp',
    icon: <BookOpen className="w-4 h-4" />,
    category: 'courses'
  },
  {
    id: '2',
    text: 'Xem tiến độ học tập của tôi',
    icon: <TrendingUp className="w-4 h-4" />,
    category: 'progress'
  },
  {
    id: '3',
    text: 'Tạo kế hoạch học tập',
    icon: <Target className="w-4 h-4" />,
    category: 'planning'
  },
  {
    id: '4',
    text: 'Giải thích khái niệm lập trình',
    icon: <Lightbulb className="w-4 h-4" />,
    category: 'explanation'
  },
  {
    id: '5',
    text: 'Tôi cần trợ giúp',
    icon: <HelpCircle className="w-4 h-4" />,
    category: 'help'
  }
];

export const ChatSuggestions: React.FC<ChatSuggestionsProps> = ({
  suggestions = defaultSuggestions,
  onSelect
}) => {
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-yellow-500" />
        Gợi ý câu hỏi
      </h3>
      
      <div className="grid grid-cols-1 gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.id}
            onClick={() => onSelect(suggestion)}
            className="flex items-center gap-3 p-3 text-left bg-white border border-slate-200 rounded-lg hover:border-primary hover:shadow-sm transition-all group"
          >
            {suggestion.icon && (
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                {suggestion.icon}
              </div>
            )}
            <span className="text-sm text-slate-700 group-hover:text-primary transition-colors">
              {suggestion.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatSuggestions;
