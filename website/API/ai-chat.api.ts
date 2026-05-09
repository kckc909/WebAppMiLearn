import axiosInstance from './axiosInstance';

const API_BASE_URL = import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  data?: any;
  suggestions?: string[];
}

export interface UserContext {
  userId: number;
  enrollments: any[];
  progress: any[];
  xpData: any;
  achievements: any[];
  goals: any[];
}

export interface ChatRequest {
  message: string;
  conversationId?: string;
  userContext?: UserContext;
}

export interface ChatResponse {
  success: boolean;
  data?: {
    message: string;
    type: 'text' | 'course_recommendation' | 'progress_analysis' | 'study_plan';
    data?: any;
    suggestions?: string[];
    conversationId: string;
  };
  error?: string;
}

// AI Chat APIs
export const aiChatApi = {
  // Send message to AI
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    try {
      const response = await axiosInstance.post(`${API_BASE_URL}/api/ai-chat/message`, request);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to send message'
      };
    }
  },

  // Get conversation history
  getConversationHistory: async (userId: number, conversationId?: string) => {
    try {
      const url = conversationId
        ? `${API_BASE_URL}/api/ai-chat/history/${userId}/${conversationId}`
        : `${API_BASE_URL}/api/ai-chat/history/${userId}`;
      
      const response = await axiosInstance.get(url);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to get history'
      };
    }
  },

  // Get user context for AI
  getUserContext: async (userId: number): Promise<UserContext | null> => {
    try {
      const response = await axiosInstance.get(`${API_BASE_URL}/api/ai-chat/context/${userId}`);
      return response.data.data;
    } catch (error) {
      return null;
    }
  },

  // Clear conversation
  clearConversation: async (userId: number, conversationId: string) => {
    try {
      const response = await axiosInstance.delete(
        `${API_BASE_URL}/api/ai-chat/conversation/${userId}/${conversationId}`
      );
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to clear conversation'
      };
    }
  },

  // Get course recommendations
  getCourseRecommendations: async (userId: number, query: string) => {
    try {
      const response = await axiosInstance.post(
        `${API_BASE_URL}/api/ai-chat/recommend-courses`,
        { userId, query }
      );
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to get recommendations'
      };
    }
  },

  // Analyze progress
  analyzeProgress: async (userId: number, courseId?: number) => {
    try {
      const response = await axiosInstance.post(
        `${API_BASE_URL}/api/ai-chat/analyze-progress`,
        { userId, courseId }
      );
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to analyze progress'
      };
    }
  },

  // Generate study plan
  generateStudyPlan: async (userId: number, preferences: any) => {
    try {
      const response = await axiosInstance.post(
        `${API_BASE_URL}/api/ai-chat/generate-study-plan`,
        { userId, preferences }
      );
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to generate study plan'
      };
    }
  },

  // Explain concept
  explainConcept: async (concept: string, level: 'beginner' | 'intermediate' | 'advanced' = 'beginner') => {
    try {
      const response = await axiosInstance.post(
        `${API_BASE_URL}/api/ai-chat/explain-concept`,
        { concept, level }
      );
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to explain concept'
      };
    }
  }
};

export default aiChatApi;
