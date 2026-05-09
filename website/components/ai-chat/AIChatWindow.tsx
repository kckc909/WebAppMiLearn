import React, { useState, useRef, useEffect } from 'react';
import { X, Minimize2, Maximize2, RotateCcw, Bot } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ChatTypingIndicator } from './ChatTypingIndicator';
import { ChatSuggestions } from './ChatSuggestions';
import { CourseRecommendationCard } from './CourseRecommendationCard';
import { ProgressAnalysisCard } from './ProgressAnalysisCard';
import { useAuth } from '../../contexts/AuthContext';
import aiChatApi, { UserContext } from '../../api/ai-chat.api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'text' | 'course_recommendation' | 'progress_analysis' | 'study_plan';
  data?: any;
  suggestions?: string[];
}

interface AIChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatWindow: React.FC<AIChatWindowProps> = ({
  isOpen,
  onClose
}) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [conversationId, setConversationId] = useState<string>('');
  const [userContext, setUserContext] = useState<UserContext | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load user context
  useEffect(() => {
    if (isOpen && user?.id && !userContext) {
      loadUserContext();
    }
  }, [isOpen, user?.id]);

  const loadUserContext = async () => {
    if (!user?.id) return;
    
    const context = await aiChatApi.getUserContext(user.id);
    if (context) {
      setUserContext(context);
    }
  };

  // Welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeName = user?.full_name ? `, ${user.full_name.split(' ')[0]}` : '';
      setMessages([
        {
          id: '1',
          role: 'assistant',
          content: `Xin chào${welcomeName}! Tôi là trợ lý AI học tập của bạn. Tôi có thể giúp bạn tìm khóa học, theo dõi tiến độ, giải thích khái niệm và nhiều hơn nữa. Bạn cần giúp gì hôm nay?`,
          timestamp: new Date(),
          type: 'text',
          suggestions: [
            'Tìm khóa học phù hợp',
            'Xem tiến độ học tập',
            'Tạo kế hoạch học'
          ]
        }
      ]);
    }
  }, [isOpen, user]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (content: string) => {
    if (!user?.id) {
      // Show login prompt
      const loginMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Vui lòng đăng nhập để sử dụng trợ lý AI. Tôi cần biết thông tin của bạn để cung cấp hỗ trợ tốt nhất.',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, loginMessage]);
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Call AI API with user context
      const response = await aiChatApi.sendMessage({
        message: content,
        conversationId: conversationId || undefined,
        userContext: userContext || undefined
      });

      if (response.success && response.data) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.data.message,
          timestamp: new Date(),
          type: response.data.type,
          data: response.data.data,
          suggestions: response.data.suggestions
        };

        setMessages(prev => [...prev, aiMessage]);
        
        if (response.data.conversationId) {
          setConversationId(response.data.conversationId);
        }
      } else {
        // Fallback to mock response if API fails
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: getMockAIResponse(content),
          timestamp: new Date(),
          type: 'text',
          suggestions: getFollowUpSuggestions(content)
        };
        setMessages(prev => [...prev, fallbackMessage]);
      }
    } catch (error) {
      // Error handling - use mock response
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getMockAIResponse(content),
        timestamp: new Date(),
        type: 'text',
        suggestions: getFollowUpSuggestions(content)
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    handleSendMessage(suggestion.text);
  };

  const handleReset = () => {
    setMessages([]);
    setIsTyping(false);
    setConversationId('');
  };

  // Mock AI response logic (fallback when API is not available)
  const getMockAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('khóa học') || lowerMessage.includes('course')) {
      return 'Tôi có thể giúp bạn tìm khóa học phù hợp! Bạn quan tâm đến lĩnh vực nào? Ví dụ: lập trình web, mobile app, data science, AI/ML, hay thiết kế?';
    }

    if (lowerMessage.includes('tiến độ') || lowerMessage.includes('progress')) {
      return 'Để xem tiến độ học tập của bạn, tôi cần biết bạn đang học khóa học nào. Bạn có thể cho tôi biết tên khóa học hoặc tôi có thể hiển thị tổng quan tiến độ tất cả các khóa học của bạn.';
    }

    if (lowerMessage.includes('kế hoạch') || lowerMessage.includes('plan')) {
      return 'Tuyệt vời! Tôi sẽ giúp bạn tạo kế hoạch học tập. Bạn có bao nhiêu thời gian mỗi ngày để học? Và bạn muốn hoàn thành mục tiêu gì trong thời gian tới?';
    }

    if (lowerMessage.includes('giải thích') || lowerMessage.includes('explain')) {
      return 'Tôi rất vui được giải thích! Bạn muốn tôi giải thích khái niệm gì? Hãy cho tôi biết chi tiết hơn nhé.';
    }

    return 'Cảm ơn bạn đã hỏi! Tôi đang học cách trả lời câu hỏi này tốt hơn. Bạn có thể thử hỏi về: tìm khóa học, xem tiến độ, tạo kế hoạch học, hoặc giải thích khái niệm.';
  };

  const getFollowUpSuggestions = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('khóa học')) {
      return ['Lập trình web', 'Mobile app', 'Data Science'];
    }

    if (lowerMessage.includes('tiến độ')) {
      return ['Xem chi tiết', 'So sánh với mục tiêu', 'Đặt mục tiêu mới'];
    }

    if (lowerMessage.includes('kế hoạch')) {
      return ['1 giờ/ngày', '2 giờ/ngày', 'Cuối tuần'];
    }

    return ['Tiếp tục', 'Hỏi khác', 'Quay lại'];
  };

  if (!isOpen) return null;

  return (
    <div
      className={`
        fixed bottom-24 right-6 z-40
        w-96 bg-white rounded-2xl shadow-2xl
        flex flex-col
        transition-all duration-300
        ${isMinimized ? 'h-16' : 'h-[600px]'}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-primary to-indigo-600 text-white rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">AI Learning Assistant</h3>
            <p className="text-xs text-white/80">Luôn sẵn sàng hỗ trợ bạn</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleReset}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            title="Reset chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            title={isMinimized ? 'Maximize' : 'Minimize'}
          >
            {isMinimized ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            title="Close chat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.length === 0 ? (
              <ChatSuggestions
                suggestions={[]}
                onSelect={handleSuggestionClick}
              />
            ) : (
              <>
                {messages.map((message) => (
                  <React.Fragment key={message.id}>
                    <ChatMessage {...message} />
                    
                    {/* Rich content based on message type */}
                    {message.type === 'course_recommendation' && message.data?.courses && (
                      <CourseRecommendationCard
                        courses={message.data.courses}
                        reason={message.data.reason}
                      />
                    )}
                    
                    {message.type === 'progress_analysis' && message.data && (
                      <ProgressAnalysisCard data={message.data} />
                    )}
                  </React.Fragment>
                ))}

                {isTyping && <ChatTypingIndicator />}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input */}
          <ChatInput
            onSend={handleSendMessage}
            disabled={isTyping}
            placeholder="Nhập câu hỏi của bạn..."
          />
        </>
      )}
    </div>
  );
};

export default AIChatWindow;
