import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Create axios instance with auth
const apiClient = axios.create({
  baseURL: API_BASE,
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const lessonService = {
  /**
   * Get lesson by ID with full config
   */
  async getLesson(lessonId: number) {
    const response = await apiClient.get(`/lessons/${lessonId}`);
    return response.data;
  },

  /**
   * Get lessons by section
   */
  async getLessonsBySection(sectionId: number) {
    const response = await apiClient.get(`/lessons/section/${sectionId}`);
    return response.data;
  },

  /**
   * Submit practice code
   */
  async submitPractice(
    lessonId: number,
    userId: number,
    code: string,
    language: string
  ) {
    const response = await apiClient.post(`/lessons/${lessonId}/practice/submit`, {
      user_id: userId,
      code,
      language,
    });
    return response.data;
  },

  /**
   * Get practice submissions for a user
   */
  async getPracticeSubmissions(lessonId: number, userId: number) {
    const response = await apiClient.get(
      `/lessons/${lessonId}/practice/submissions`,
      {
        params: { user_id: userId },
      }
    );
    return response.data;
  },

  /**
   * Get best practice submission
   */
  async getBestPracticeSubmission(lessonId: number, userId: number) {
    const response = await apiClient.get(`/lessons/${lessonId}/practice/best`, {
      params: { user_id: userId },
    });
    return response.data;
  },

  /**
   * Submit exam answers
   */
  async submitExam(
    lessonId: number,
    userId: number,
    answers: Record<number, any>,
    timeSpent: number
  ) {
    const response = await apiClient.post(`/lessons/${lessonId}/exam/submit`, {
      user_id: userId,
      answers,
      time_spent: timeSpent,
    });
    return response.data;
  },

  /**
   * Get exam attempts for a user
   */
  async getExamAttempts(lessonId: number, userId: number) {
    const response = await apiClient.get(`/lessons/${lessonId}/exam/attempts`, {
      params: { user_id: userId },
    });
    return response.data;
  },

  /**
   * Get best exam attempt
   */
  async getBestExamAttempt(lessonId: number, userId: number) {
    const response = await apiClient.get(`/lessons/${lessonId}/exam/best`, {
      params: { user_id: userId },
    });
    return response.data;
  },
};
