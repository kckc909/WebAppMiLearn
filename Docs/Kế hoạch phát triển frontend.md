w# KẾ HOẠCH PHÁT TRIỂN FRONTEND - MILEARN
**Chi tiết kế hoạch triển khai các tính năng frontend còn thiếu | Ngày: 06/05/2026**

> **Mục tiêu:** Xây dựng các tính năng frontend nâng cao để tăng engagement, cá nhân hóa và trải nghiệm học tập.

---

## 📋 TỔNG QUAN KẾ HOẠCH

**Phạm vi:** Bỏ qua mobile app, tập trung vào web frontend
**AI Focus:** AI Chat Assistant + Learning Path Recommendations
**Đối tượng:** Student engagement và personalization

---

## 🎯 PHASE 1: GAMIFICATION & ENGAGEMENT (3 tháng)

### **1.1 XP & Level System**

**Frontend Components:**
```typescript
// Components cần tạo
- XPProgressBar.tsx         // Thanh tiến trình XP
- LevelBadge.tsx            // Huy hiệu cấp độ
- XPNotification.tsx       // Thông báo nhận XP
- LevelUpModal.tsx         // Modal thăng cấp
- XPHistory.tsx            // Lịch sử nhận XP
```

**Luồng vận hành người dùng:**

**1. Student tham gia khóa học:**
- **Hệ thống hiển thị:** Thanh XP ở top navigation, badge cấp độ cạnh tên
- **User action:** Hoàn thành bài học, quiz, assignment
- **Hệ thống xử lý:** Tính XP dựa trên độ khó + thời gian hoàn thành
- **UI Response:** Animation XP tăng, notification popup "Earned 50 XP!"

**2. Level progression:**
- **Hệ thống hiển thị:** Progress bar fill animation, level badge update
- **User action:** Click vào level badge xem chi tiết
- **Hệ thống hiển thị:** Modal với thông tin cấp độ, XP cần thiết, unlock features

**3. XP Rewards:**
- **Hệ thống hiển thị:** Daily XP goals, streak counter
- **User action:** Hoàn thành daily goals
- **Hệ thống xử lý:** Tính bonus XP, update streak
- **UI Response:** Confetti animation, reward notification

**Database Schema:**
```sql
user_xp_progress {
  user_id, current_xp, current_level, 
  total_xp_earned, daily_xp, streak_days,
  last_activity_date
}

xp_transactions {
  user_id, xp_amount, source_type, 
  source_id, created_at, description
}

level_requirements {
  level, required_xp, unlocked_features,
  badge_url, title, description
}
```

---

### **1.2 Achievement System**

**Frontend Components:**
```typescript
// Components cần tạo
- AchievementGrid.tsx       // Grid hiển thị achievements
- AchievementCard.tsx       // Card từng achievement
- AchievementProgress.tsx   // Progress của achievement
- AchievementModal.tsx      // Modal chi tiết achievement
- AchievementShare.tsx      // Share achievement
```

**Luồng vận hành người dùng:**

**1. Achievement Discovery:**
- **Hệ thống hiển thị:** Tab "Achievements" trong profile, badges trên dashboard
- **User action:** Click vào Achievement tab
- **Hệ thống hiển thị:** Grid các achievements với status (locked/unlocked)

**2. Achievement Progress:**
- **Hệ thống hiển thị:** Progress bars, completion percentage
- **User action:** Hover qua achievement card
- **Hệ thống hiển thị:** Tooltip với requirements và current progress

**3. Achievement Unlock:**
- **Hệ thống xử lý:** Check conditions khi user action
- **UI Response:** Modal popup "Achievement Unlocked!", animation badge
- **User action:** Share achievement, view details

**Achievement Types:**
- **Learning:** Complete X lessons, finish course, get perfect score
- **Streak:** 7-day streak, 30-day streak, 100-day streak  
- **Engagement:** Post in forum, help others, complete daily goals
- **Mastery:** Complete all courses in category, get expert certification

---

### **1.3 Leaderboard**

**Frontend Components:**
```typescript
// Components cần tạo
- LeaderboardTable.tsx       // Bảng xếp hạng
- LeaderboardFilters.tsx     // Filter theo category/time
- LeaderboardProfile.tsx     // Profile trong leaderboard
- LeaderboardRank.tsx        // Rank badge
- LeaderboardStats.tsx       // Stats cá nhân
```

**Luồng vận hành người dùng:**

**1. Leaderboard Access:**
- **Hệ thống hiển thị:** Tab "Leaderboard" trong navigation
- **User action:** Click vào Leaderboard tab
- **Hệ thống hiển thị:** Bảng xếp hạng toàn hệ thống với filters

**2. Leaderboard Filtering:**
- **User action:** Filter by category (Weekly/Monthly/All-time), by course
- **Hệ thống xử lý:** Update leaderboard data based on filters
- **UI Response:** Smooth transition animation, updated rankings

**3. Personal Ranking:**
- **Hệ thống hiển thị:** Highlight user's position, show personal stats
- **User action:** Click vào profile trong leaderboard
- **Hệ thống hiển thị:** Modal với detailed stats, achievements, XP history

**Leaderboard Categories:**
- **Overall XP:** Tổng XP tất cả thời gian
- **Weekly XP:** XP trong tuần
- **Course Mastery:** Hoàn thành khóa học
- **Streak Champion:** Chuỗi ngày học dài nhất
- **Achievement Hunter:** Số achievements unlocked

---

## 🤖 PHASE 2: AI CHAT ASSISTANT (2 tháng)

### **2.1 AI Chat Interface**

**Frontend Components:**
```typescript
// Components cần tạo
- AIChatWindow.tsx          // Cửa sổ chat chính
- ChatMessage.tsx           // Component message
- ChatInput.tsx             // Input chat với typing indicator
- ChatSuggestions.tsx       // Quick suggestions
- ChatHistory.tsx           // History sidebar
- ChatTypingIndicator.tsx   // AI typing animation
```

**Luồng vận hành người dùng:**

**1. Chat Access:**
- **Hệ thống hiển thị:** Floating chat button ở bottom-right
- **User action:** Click chat button hoặc shortcut Ctrl+K
- **Hệ thống hiển thị:** Chat window slide up với welcome message

**2. Initial Chat:**
- **AI Response:** "Hi! I'm your AI learning assistant. How can I help you today?"
- **Quick Suggestions:** ["Help me find courses", "Explain this concept", "Track my progress"]
- **User action:** Type message hoặc click suggestion

**3. Chat Interaction:**
- **User input:** Natural language questions about learning
- **AI Processing:** NLP analysis + context awareness + user data integration
- **AI Response:** Personalized answers with course recommendations, study tips

**Chat Features:**
- **Smart Suggestions:** Contextual quick replies based on conversation
- **Rich Messages:** Course cards, video links, quiz suggestions
- **Voice Input:** Speech-to-text for mobile (future)
- **Message History:** Persistent chat history with search
- **Typing Indicators:** Real-time typing animation

---

### **2.2 AI Capabilities**

**Frontend Integration:**

**1. Course Recommendations:**
- **User query:** "I want to learn web development"
- **AI Response:** Card grid với recommended courses
- **UI Elements:** Course cards with preview, difficulty, duration
- **User action:** Click course card for details

**2. Concept Explanation:**
- **User query:** "Explain React hooks simply"
- **AI Response:** Step-by-step explanation with code examples
- **UI Elements:** Code syntax highlighting, diagrams, related resources
- **User action:** Ask follow-up questions, save explanation

**3. Progress Tracking:**
- **User query:** "How am I doing in JavaScript course?"
- **AI Response:** Progress dashboard with charts, recommendations
- **UI Elements:** Progress bars, completion stats, next steps
- **User action:** View detailed analytics, set goals

**4. Study Planning:**
- **User query:** "Help me create a study plan for this month"
- **AI Response:** Calendar view with suggested schedule
- **UI Elements:** Interactive calendar, time blocks, reminders
- **User action:** Accept plan, modify schedule, set reminders

---

### **2.3 AI Context Integration**

**Data Sources for AI:**
```typescript
// User context data
interface UserContext {
  profile: UserProfile;
  enrollments: CourseEnrollment[];
  progress: LearningProgress[];
  preferences: LearningPreferences;
  goals: LearningGoals[];
  achievements: Achievement[];
  xp_progress: XPProgress;
}

// AI response types
interface AIResponse {
  type: 'text' | 'course_recommendation' | 'progress_analysis' | 'study_plan';
  content: string;
  data?: any; // Course data, progress data, etc.
  suggestions?: string[];
  follow_up_questions?: string[];
}
```

**Context-Aware Responses:**
- **Personalized:** Based on user's current courses, progress, goals
- **Relevant:** Only suggest courses matching user's interests and level
- **Actionable:** Provide clear next steps and actionable advice
- **Engaging:** Friendly tone, encouraging messages, motivational support

---

## 🎯 PHASE 3: LEARNING PATH RECOMMENDATIONS (2 tháng)

### **3.1 Learning Path Visualization**

**Frontend Components:**
```typescript
// Components cần tạo
- LearningPathCanvas.tsx    // Canvas hiển thị learning path
- PathNode.tsx              // Node trong learning path
- PathConnection.tsx        // Connection lines
- PathProgress.tsx          // Progress trên path
- PathDetails.tsx           // Details của node
- PathRecommendations.tsx   // Recommended paths
```

**Luồng vận hành người dùng:**

**1. Path Discovery:**
- **Hệ thống hiển thị:** Tab "Learning Paths" trong navigation
- **User action:** Click vào Learning Paths tab
- **Hệ thống hiển thị:** Grid các learning paths với categories

**2. Path Selection:**
- **User action:** Click vào learning path card
- **Hệ thống hiển thị:** Interactive canvas với nodes và connections
- **UI Elements:** Path overview, estimated duration, difficulty level

**3. Path Navigation:**
- **User action:** Click vào node trong path
- **Hệ thống hiển thị:** Node details với course info, prerequisites
- **UI Response:** Highlight connections, show progress indicators

---

### **3.2 Personalized Path Generation**

**AI Path Generation Logic:**

**1. User Assessment:**
- **Hệ thống hiển thị:** Assessment quiz hoặc skill gap analysis
- **User action:** Complete assessment questions
- **AI Processing:** Analyze responses, identify skill gaps, determine level

**2. Path Creation:**
- **AI Algorithm:** Rule-based + ML recommendations
- **Factors:** Current skills, goals, time availability, learning style
- **Output:** Personalized learning path with specific courses and timeline

**3. Path Customization:**
- **User action:** Modify suggested path, add/remove courses
- **Hệ thống hiển thị:** Drag-and-drop interface for path editing
- **AI Response:** Adjust recommendations based on user changes

---

### **3.3 Path Progress Tracking**

**Frontend Features:**

**1. Progress Visualization:**
- **Hệ thống hiển thị:** Color-coded nodes (completed, in-progress, locked)
- **UI Elements:** Progress percentage, time spent, next milestone
- **User action:** Click node for detailed progress

**2. Milestone Tracking:**
- **Hệ thống hiển thị:** Milestone markers with rewards
- **UI Response:** Celebration animations on milestone completion
- **User action:** Share milestones, view rewards

**3. Path Analytics:**
- **Hệ thống hiển thị:** Dashboard with path completion stats
- **UI Elements:** Time tracking, skill improvement, course completion rates
- **User action:** Export progress report, set new goals

---

## 🎯 PHASE 4: ADVANCED ANALYTICS & PERSONALIZATION (2 tháng)

### **4.1 Learning Analytics Dashboard**

**Frontend Components:**
```typescript
// Components cần tạo
- AnalyticsDashboard.tsx    // Dashboard chính
- ProgressChart.tsx        // Charts cho progress
- LearningHeatmap.tsx      // Heatmap activity
- SkillRadar.tsx           // Radar chart skills
- PerformanceMetrics.tsx   // Metrics cards
- AnalyticsFilters.tsx     // Filter controls
```

**Luồng vận hành người dùng:**

**1. Dashboard Access:**
- **Hệ thống hiển thị:** Tab "Analytics" trong user dashboard
- **User action:** Click vào Analytics tab
- **Hệ thống hiển thị:** Comprehensive analytics dashboard

**2. Progress Visualization:**
- **Charts:** Line charts for learning progress, bar charts for course completion
- **Heatmap:** Daily activity heatmap showing study patterns
- **User action:** Hover for details, click for drill-down

**3. Skill Analysis:**
- **Radar Chart:** Visual representation of skill levels across categories
- **User action:** Click skill areas for detailed breakdown
- **AI Insights:** Personalized recommendations for skill improvement

---

### **4.2 Personalization Engine**

**Frontend Personalization Features:**

**1. Adaptive UI:**
- **Content Recommendation:** Personalized course suggestions on homepage
- **Learning Style:** Adjust interface based on learning preferences
- **Difficulty Adjustment:** Modify content difficulty based on performance

**2. Smart Notifications:**
- **Timing:** Intelligent notification timing based on user patterns
- **Content:** Personalized messages with specific course recommendations
- **Frequency:** Adaptive notification frequency based on engagement

**3. Goal Setting:**
- **Smart Goals:** AI-assisted goal setting based on current progress
- **Milestone Planning:** Break down large goals into achievable milestones
- **Progress Tracking:** Real-time progress updates with motivational messages

---

## 🎯 PHASE 5: LESSON TYPE CLASSIFICATION & QUIZ SYSTEM (2 tháng)

### **5.1 Lesson Type System**

**Mục tiêu:** Xây dựng hệ thống phân loại bài học với 3 loại chính, tất cả tự động chấm điểm theo đáp án có sẵn, không cần tương tác với giảng viên.

**Frontend Components:**
```typescript
// Components cần tạo
- LessonTypeIndicator.tsx    // Badge hiển thị loại bài học
- LessonTypeIcon.tsx         // Icon cho từng loại bài học
- LessonCompletionGate.tsx   // Gate kiểm tra điều kiện hoàn thành
- LessonNavigationControl.tsx // Điều khiển navigation theo loại
- LessonSettingsPanel.tsx    // Panel cài đặt cho instructor
- LessonPreviewBadge.tsx     // Badge đánh dấu bài học xem thử
- TryRunPanel.tsx            // Panel chạy thử code (optional)
```

**Các loại bài học (Lesson Types):**

### **1. THEORY (Lý thuyết) 📚**

**Icon:** 📚 Book | **Màu:** Blue

**Mô tả:** Bài học lý thuyết với nội dung đọc/xem, có thể có phần chạy thử code (optional)

**Cấu trúc:**
- **Phần 1: Nội dung lý thuyết** (bắt buộc)
  - Text content (Markdown/Rich text)
  - Video (optional)
  - Images/Diagrams
  - Code examples (read-only)
  
- **Phần 2: Chạy thử** (optional - chỉ với bài có code)
  - Code editor (editable)
  - Run button
  - Console output
  - Không chấm điểm, chỉ để thử nghiệm

**Điều kiện hoàn thành:**
- Đọc/xem hết nội dung (scroll to bottom hoặc watch video)
- Nhấn nút "Đánh dấu hoàn thành"
- **Không có điều kiện chặn** - có thể tiếp tục ngay

**Navigation:**
- ✅ Có thể nhấn "Tiếp tục" bất cứ lúc nào
- ✅ Không bị chặn

**UI Elements:**
```typescript
interface TheoryLessonUI {
  // Content area
  contentBlocks: ContentBlock[];  // Text, video, image, code
  
  // Try-run area (optional)
  tryRunEditor?: {
    code: string;
    language: string;
    readOnly: false;
    showRunButton: true;
    showOutput: true;
  };
  
  // Progress
  scrollProgress: number;  // % đã scroll
  videoProgress?: number;  // % đã xem video
  
  // Actions
  markCompleteButton: {
    enabled: true;
    text: "Đánh dấu hoàn thành";
  };
  
  continueButton: {
    enabled: true;
    text: "Tiếp tục";
  };
}
```

---

### **2. PRACTICE (Thực hành) 💻**

**Icon:** 💻 Laptop | **Màu:** Green

**Mô tả:** Bài học lý thuyết + bài tập thực hành, phải đạt yêu cầu mới được tiếp tục

**Cấu trúc:**
- **Phần 1: Nội dung lý thuyết** (bắt buộc)
  - Giống THEORY lesson
  - Hướng dẫn làm bài tập
  
- **Phần 2: Bài tập thực hành** (bắt buộc)
  - Problem description
  - Code editor với starter code
  - Test cases (hidden + visible)
  - Submit button
  - Results panel

**Điều kiện hoàn thành:**
- ✅ Đọc hết phần lý thuyết
- ✅ **Submit code và pass tất cả test cases**
- ❌ Không pass = không thể tiếp tục

**Navigation:**
- ❌ Bị chặn cho đến khi pass test cases
- ✅ Sau khi pass: có thể tiếp tục

**Chấm điểm tự động:**
```typescript
interface PracticeGrading {
  testCases: TestCase[];
  
  // Auto grading
  runTests: (userCode: string) => {
    results: {
      testId: number;
      passed: boolean;
      input: any;
      expectedOutput: any;
      actualOutput: any;
      executionTime: number;
      error?: string;
    }[];
    
    totalTests: number;
    passedTests: number;
    score: number;  // passedTests / totalTests * 100
    passed: boolean; // score >= minimumScore
  };
  
  // Settings
  minimumScore: number;  // Default: 100% (pass all tests)
  allowRetry: boolean;   // Default: true (unlimited)
  showSolution: boolean; // Show after passing
}
```

**UI Elements:**
```typescript
interface PracticeLessonUI {
  // Theory section
  theoryContent: ContentBlock[];
  
  // Practice section
  practiceArea: {
    problemDescription: string;
    codeEditor: {
      starterCode: string;
      language: string;
      readOnly: false;
    };
    
    testCasesPanel: {
      visibleTests: TestCase[];  // Hiển thị input/output mẫu
      hiddenTestsCount: number;  // Số test cases ẩn
    };
    
    resultsPanel: {
      show: boolean;
      passedTests: number;
      totalTests: number;
      score: number;
      details: TestResult[];
    };
    
    actions: {
      runButton: { text: "Chạy thử", enabled: true };
      submitButton: { text: "Nộp bài", enabled: true };
      retryButton: { text: "Làm lại", enabled: boolean };
      solutionButton: { text: "Xem đáp án", enabled: boolean };
    };
  };
  
  // Navigation
  continueButton: {
    enabled: boolean;  // Only after passing
    text: "Tiếp tục";
    tooltip?: "Cần pass tất cả test cases để tiếp tục";
  };
}
```

**Lưu kết quả:**
```sql
-- Lưu vào lesson_progress
{
  lesson_id: number,
  user_id: number,
  is_completed: boolean,
  completion_data: {
    type: 'practice',
    submissions: [
      {
        attempt: number,
        code: string,
        submitted_at: timestamp,
        test_results: {
          passed_tests: number,
          total_tests: number,
          score: number,
          details: TestResult[]
        }
      }
    ],
    best_score: number,
    passed: boolean
  }
}
```

---

### **3. EXAM (Kiểm tra) ✅**

**Icon:** ✅ Check mark | **Màu:** Red

**Mô tả:** Bài kiểm tra với câu hỏi trắc nghiệm/tự luận/code, phải đạt điểm tối thiểu mới được tiếp tục

**Cấu trúc:**
- **Phần 1: Hướng dẫn** (optional)
  - Exam instructions
  - Time limit
  - Passing score
  - Number of questions
  
- **Phần 2: Câu hỏi kiểm tra** (bắt buộc)
  - Multiple choice questions
  - True/False questions
  - Fill in the blank
  - Code challenges (với test cases)
  - Short answer (auto-graded by keywords)

**Điều kiện hoàn thành:**
- ✅ Trả lời tất cả câu hỏi
- ✅ **Submit và đạt điểm tối thiểu** (VD: 70%)
- ❌ Không đạt = không thể tiếp tục (có thể làm lại nếu cho phép)

**Navigation:**
- ❌ Bị chặn cho đến khi đạt điểm tối thiểu
- ✅ Sau khi đạt: có thể tiếp tục

**Các dạng câu hỏi (tự động chấm):**

**1. Multiple Choice (Trắc nghiệm):**
```typescript
interface MultipleChoiceQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswers: number[];  // Có thể nhiều đáp án đúng
  points: number;
  explanation?: string;
}

// Auto grading: So sánh user answer với correctAnswers
```

**2. True/False (Đúng/Sai):**
```typescript
interface TrueFalseQuestion {
  id: number;
  statement: string;
  correctAnswer: boolean;
  points: number;
  explanation?: string;
}

// Auto grading: So sánh boolean
```

**3. Fill in the Blank (Điền chỗ trống):**
```typescript
interface FillBlankQuestion {
  id: number;
  text: string;  // "React uses ____ to update the UI"
  blanks: {
    position: number;
    correctAnswers: string[];  // ["virtual DOM", "VDOM", "virtualDOM"]
    caseSensitive: boolean;
    points: number;
  }[];
  explanation?: string;
}

// Auto grading: Check if user answer matches any correct answer
```

**4. Code Challenge (Coding):**
```typescript
interface CodeChallengeQuestion {
  id: number;
  problem: string;
  starterCode: string;
  language: string;
  testCases: TestCase[];
  points: number;
  explanation?: string;
}

// Auto grading: Run test cases (giống PRACTICE)
```

**5. Short Answer (Trả lời ngắn - auto-graded):**
```typescript
interface ShortAnswerQuestion {
  id: number;
  question: string;
  keywords: string[];  // Keywords phải có trong câu trả lời
  minWords: number;
  maxWords: number;
  points: number;
  explanation?: string;
}

// Auto grading: 
// - Check word count
// - Check if all keywords present (case-insensitive)
// - Partial credit based on keyword matches
```

**Chấm điểm tự động:**
```typescript
interface ExamGrading {
  questions: Question[];
  
  // Auto grading
  gradeExam: (userAnswers: Answer[]) => {
    results: {
      questionId: number;
      userAnswer: any;
      correctAnswer: any;
      isCorrect: boolean;
      pointsEarned: number;
      pointsPossible: number;
      feedback?: string;
    }[];
    
    totalPoints: number;
    earnedPoints: number;
    score: number;  // (earnedPoints / totalPoints) * 100
    passed: boolean; // score >= minimumScore
    timeSpent: number;
  };
  
  // Settings
  minimumScore: number;  // Default: 70%
  timeLimit?: number;    // Minutes (optional)
  allowRetry: boolean;   // Default: true
  maxAttempts?: number;  // Default: unlimited
  showResultsImmediately: boolean; // Default: true
  showCorrectAnswers: boolean;     // Default: true (after passing)
}
```

**UI Elements:**
```typescript
interface ExamLessonUI {
  // Instructions
  instructions: {
    timeLimit?: number;
    passingScore: number;
    questionCount: number;
    totalPoints: number;
  };
  
  // Timer (if time limit)
  timer?: {
    remaining: number;
    warning: boolean;  // Show warning at 5 min
  };
  
  // Questions
  questionList: {
    currentQuestion: number;
    totalQuestions: number;
    questions: Question[];
    answers: Map<number, any>;
  };
  
  // Navigation
  questionNav: {
    previousButton: { enabled: boolean };
    nextButton: { enabled: boolean };
    submitButton: { enabled: boolean; text: "Nộp bài" };
  };
  
  // Results (after submit)
  results?: {
    score: number;
    passed: boolean;
    earnedPoints: number;
    totalPoints: number;
    timeSpent: number;
    breakdown: QuestionResult[];
    
    actions: {
      reviewButton: { text: "Xem lại câu trả lời" };
      retryButton?: { text: "Làm lại", enabled: boolean };
      continueButton: { text: "Tiếp tục", enabled: boolean };
    };
  };
  
  // Continue button
  continueButton: {
    enabled: boolean;  // Only after passing
    text: "Tiếp tục";
    tooltip?: "Cần đạt 70% để tiếp tục";
  };
}
```

**Lưu kết quả:**
```sql
-- Lưu vào lesson_progress
{
  lesson_id: number,
  user_id: number,
  is_completed: boolean,
  completion_data: {
    type: 'exam',
    attempts: [
      {
        attempt: number,
        started_at: timestamp,
        submitted_at: timestamp,
        time_spent: number,
        answers: {
          question_id: number,
          user_answer: any,
          is_correct: boolean,
          points_earned: number
        }[],
        score: number,
        passed: boolean
      }
    ],
    best_score: number,
    passed: boolean
  }
}

}
```

---

### **5.2 Lesson Navigation Logic**

**Luồng vận hành người dùng:**

**1. Lesson Access Control:**
```typescript
// Logic kiểm tra quyền truy cập bài học
interface LessonAccessCheck {
  canAccess: boolean;
  reason?: 'locked' | 'preview_only' | 'enrollment_required';
  previousLessonRequired?: number;
}

// Kiểm tra điều kiện mở khóa
const checkLessonAccess = (lesson: Lesson, userProgress: Progress) => {
  // Bài đầu tiên luôn mở
  if (lesson.orderIndex === 0) return { canAccess: true };
  
  // Kiểm tra bài trước đã hoàn thành chưa
  const previousLesson = getPreviousLesson(lesson);
  if (!previousLesson.isCompleted) {
    return {
      canAccess: false,
      reason: 'locked',
      previousLessonRequired: previousLesson.id
    };
  }
  
  return { canAccess: true };
};
```

**2. Completion Gate Logic:**
```typescript
// Logic kiểm tra điều kiện hoàn thành theo loại bài học
interface CompletionRequirement {
  type: LessonType;
  canComplete: boolean;
  canProceed: boolean;
  message?: string;
  progress?: number;
}

const checkCompletionRequirement = (lesson: Lesson, userActivity: Activity) => {
  switch (lesson.lessonType) {
    case 'THEORY':
      // Có thể đánh dấu hoàn thành bất cứ lúc nào
      return { 
        canComplete: true, 
        canProceed: true,
        message: "Nhấn 'Đánh dấu hoàn thành' để tiếp tục"
      };
      
    case 'PRACTICE':
      // Phải pass tất cả test cases
      const passedTests = userActivity.testResults?.filter(t => t.passed).length || 0;
      const totalTests = lesson.practiceConfig.testCases.length;
      const practiceScore = (passedTests / totalTests) * 100;
      const practicePassed = practiceScore >= (lesson.practiceConfig.minimumScore || 100);
      
      return {
        canComplete: practicePassed,
        canProceed: practicePassed,
        message: practicePassed
          ? "Đã hoàn thành! Có thể tiếp tục"
          : `Đã pass ${passedTests}/${totalTests} test cases. Cần pass tất cả để tiếp tục.`,
        progress: practiceScore
      };
      
    case 'EXAM':
      // Phải đạt điểm tối thiểu
      const examScore = userActivity.examScore || 0;
      const minScore = lesson.examConfig.minimumScore || 70;
      const examPassed = examScore >= minScore;
      
      return {
        canComplete: examPassed,
        canProceed: examPassed,
        message: examPassed
          ? `Đã đạt ${examScore}%! Có thể tiếp tục`
          : `Điểm hiện tại: ${examScore}%. Cần đạt tối thiểu ${minScore}% để tiếp tục.`,
        progress: examScore
      };
      
    default:
      return { canComplete: true, canProceed: true };
  }
};
```

**3. Navigation Control:**
- **Hệ thống hiển thị:** 
  - Nút "Tiếp tục" với trạng thái enabled/disabled
  - Tooltip giải thích tại sao không thể tiếp tục
  - Progress indicator cho từng loại bài học
  
- **User action:** Nhấn "Tiếp tục"
  
- **Hệ thống xử lý:**
  - Kiểm tra completion requirement
  - Nếu chưa đủ điều kiện: Hiển thị toast thông báo
  - Nếu đủ điều kiện: Navigate sang bài tiếp theo
  
- **UI Response:**
  - Toast notification với icon phù hợp
  - Animation chuyển bài
  - Update progress bar

**4. Toast Notifications:**
```typescript
// Toast messages cho từng trường hợp
const navigationToasts = {
  theory: {
    notCompleted: "💡 Vui lòng đánh dấu hoàn thành bài học trước khi tiếp tục",
    completed: "✅ Đã hoàn thành bài học!"
  },
  
  practice: {
    notPassed: "❌ Cần pass tất cả test cases để tiếp tục",
    partialPass: (passed: number, total: number) => 
      `⚠️ Đã pass ${passed}/${total} test cases. Cần pass tất cả để tiếp tục.`,
    passed: "🎉 Đã pass tất cả test cases! Có thể tiếp tục."
  },
  
  exam: {
    notPassed: (score: number, minScore: number) =>
      `❌ Điểm hiện tại: ${score}%. Cần đạt tối thiểu ${minScore}% để tiếp tục.`,
    passed: (score: number) =>
      `🎉 Đã đạt ${score}%! Có thể tiếp tục.`
  }
};
```

---

### **5.3 Lesson Settings Panel (Instructor)**

**Mục tiêu:** Cho phép instructor cấu hình chi tiết cho từng bài học.

**Frontend Components:**
```typescript
// Components cần tạo
- LessonSettingsPanel.tsx     // Panel chính
- LessonTypeSelector.tsx      // Chọn loại bài học (3 loại)
- TheorySettings.tsx          // Cài đặt bài lý thuyết
- PracticeSettings.tsx        // Cài đặt bài thực hành
- ExamSettings.tsx            // Cài đặt bài kiểm tra
- PreviewSettings.tsx         // Cài đặt học thử
- TestCaseEditor.tsx          // Editor cho test cases
- QuestionEditor.tsx          // Editor cho câu hỏi exam
```

**Luồng vận hành người dùng:**

**1. Lesson Type Selection:**
- **Hệ thống hiển thị:** 3 cards với icon và mô tả
  - 📚 THEORY - Lý thuyết (có thể có chạy thử)
  - 💻 PRACTICE - Lý thuyết + Thực hành (bắt buộc pass)
  - ✅ EXAM - Kiểm tra (bắt buộc đạt điểm)
  
- **User action:** Chọn loại bài học
- **UI Response:** Hiển thị settings panel tương ứng

**2. Settings cho từng loại:**

**THEORY Settings:**
```typescript
interface TheoryLessonSettings {
  // Content blocks (text, video, image, code examples)
  contentBlocks: ContentBlock[];
  
  // Try-run settings (optional)
  enableTryRun: boolean;
  tryRunConfig?: {
    language: string;
    starterCode: string;
    showConsole: boolean;
  };
  
  // Completion
  requireScrollToBottom: boolean;  // Default: false
  requireVideoWatch?: number;      // % video phải xem (nếu có video)
}
```

**PRACTICE Settings:**
```typescript
interface PracticeLessonSettings {
  // Theory section
  theoryContent: ContentBlock[];
  
  // Practice section
  practiceConfig: {
    problemDescription: string;
    language: string;
    starterCode: string;
    
    // Test cases
    testCases: {
      id: number;
      input: any;
      expectedOutput: any;
      isVisible: boolean;  // Hiển thị cho student hay không
      points: number;
    }[];
    
    // Grading
    minimumScore: number;  // Default: 100 (pass all tests)
    allowRetry: boolean;   // Default: true
    
    // Solution
    showSolution: boolean;
    solutionCode?: string;
    solutionUnlockAfter?: number; // Minutes after first attempt
  };
}
```

**EXAM Settings:**
```typescript
interface ExamLessonSettings {
  // Instructions
  instructions?: string;
  
  // Questions
  questions: Question[];  // Multiple choice, True/False, Fill blank, Code, Short answer
  
  // Grading
  minimumScore: number;  // Default: 70%
  
  // Time
  timeLimit?: number;    // Minutes (optional)
  
  // Attempts
  allowRetry: boolean;   // Default: true
  maxAttempts?: number;  // Default: unlimited
  
  // Results
  showResultsImmediately: boolean;  // Default: true
  showCorrectAnswers: boolean;      // Default: true (after passing)
  showExplanations: boolean;        // Default: true
}
```

**3. Test Case Editor (for PRACTICE):**
```typescript
interface TestCaseEditorUI {
  testCases: TestCase[];
  
  actions: {
    addTestCase: () => void;
    removeTestCase: (id: number) => void;
    toggleVisibility: (id: number) => void;
    runTests: (code: string) => void;  // Test với solution code
  };
  
  form: {
    input: JSONEditor;           // JSON input
    expectedOutput: JSONEditor;  // JSON expected output
    isVisible: Checkbox;
    points: NumberInput;
  };
}
```

**4. Question Editor (for EXAM):**
```typescript
interface QuestionEditorUI {
  questionType: 'multiple_choice' | 'true_false' | 'fill_blank' | 'code' | 'short_answer';
  
  // Common fields
  question: RichTextEditor;
  points: NumberInput;
  explanation: RichTextEditor;
  
  // Type-specific fields
  typeSpecificFields: {
    multiple_choice: {
      options: string[];
      correctAnswers: number[];
      allowMultiple: boolean;
    };
    
    true_false: {
      correctAnswer: boolean;
    };
    
    fill_blank: {
      blanks: {
        correctAnswers: string[];
        caseSensitive: boolean;
      }[];
    };
    
    code: {
      language: string;
      starterCode: string;
      testCases: TestCase[];
    };
    
    short_answer: {
      keywords: string[];
      minWords: number;
      maxWords: number;
    };
  };
}
```

---

### **5.4 UI/UX Enhancements**

**1. Lesson Type Indicators:**
```typescript
// Badge với màu sắc riêng
const lessonTypeBadges = {
  THEORY: {
    icon: '📚',
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    label: 'Lý thuyết'
  },
  PRACTICE: {
    icon: '💻',
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
    label: 'Thực hành'
  },
  EXAM: {
    icon: '✅',
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    label: 'Kiểm tra'
  }
};
```

**2. Progress Indicators:**
- **THEORY:** Simple checkmark khi hoàn thành
- **PRACTICE:** Progress bar với số test cases passed
- **EXAM:** Score percentage với pass/fail indicator

**3. Navigation Feedback:**
```typescript
// Visual feedback cho navigation
interface NavigationFeedback {
  // Continue button states
  continueButton: {
    theory: {
      enabled: true,
      text: "Tiếp tục",
      className: "bg-blue-500 hover:bg-blue-600"
    },
    practice: {
      enabled: boolean,  // Based on test results
      text: boolean ? "Tiếp tục" : "Chưa hoàn thành",
      className: boolean 
        ? "bg-green-500 hover:bg-green-600"
        : "bg-gray-300 cursor-not-allowed",
      tooltip: "Cần pass tất cả test cases"
    },
    exam: {
      enabled: boolean,  // Based on score
      text: boolean ? "Tiếp tục" : "Chưa đạt",
      className: boolean
        ? "bg-red-500 hover:bg-red-600"
        : "bg-gray-300 cursor-not-allowed",
      tooltip: "Cần đạt 70% để tiếp tục"
    }
  };
  
  // Lock indicators
  lockedLesson: {
    icon: "🔒",
    message: "Hoàn thành bài trước để mở khóa",
    className: "opacity-50 cursor-not-allowed"
  };
}
```

**4. Completion Modals:**
```typescript
// Modal hiển thị khi hoàn thành bài học
interface CompletionModal {
  theory: {
    title: "✅ Đã hoàn thành!",
    message: "Bạn đã hoàn thành bài học lý thuyết",
    actions: ["Tiếp tục", "Xem lại"]
  },
  
  practice: {
    title: "🎉 Xuất sắc!",
    message: (score: number) => `Bạn đã pass ${score}% test cases`,
    stats: {
      passedTests: number,
      totalTests: number,
      timeSpent: string
    },
    actions: ["Tiếp tục", "Xem đáp án"]
  },
  
  exam: {
    title: (passed: boolean) => passed ? "🎉 Đã đạt!" : "😔 Chưa đạt",
    message: (score: number, minScore: number) => 
      `Điểm của bạn: ${score}% (Cần: ${minScore}%)`,
    stats: {
      correctAnswers: number,
      totalQuestions: number,
      timeSpent: string
    },
    actions: passed 
      ? ["Tiếp tục", "Xem lại câu trả lời"]
      : ["Làm lại", "Xem lại câu trả lời"]
  }
};
```

---

### **5.5 Backend Integration**

**API Endpoints:**

```typescript
// Lesson endpoints
GET    /api/lessons/:id                    // Get lesson with type & config
PUT    /api/lessons/:id/settings           // Update lesson settings
POST   /api/lessons/:id/complete           // Mark lesson complete (with validation)

// Practice endpoints
POST   /api/lessons/:id/practice/run       // Run code with test cases
POST   /api/lessons/:id/practice/submit    // Submit practice solution
GET    /api/lessons/:id/practice/solution  // Get solution (if unlocked)

// Exam endpoints
GET    /api/lessons/:id/exam                // Get exam questions
POST   /api/lessons/:id/exam/submit         // Submit exam answers
GET    /api/lessons/:id/exam/results        // Get exam results
POST   /api/lessons/:id/exam/retry          // Retry exam

// Progress endpoints
GET    /api/progress/:userId/:courseId      // Get user progress
POST   /api/progress/update                 // Update progress
```

**Database Schema:**

```sql
-- Update lessons table
ALTER TABLE lessons 
ADD COLUMN lesson_type ENUM('THEORY', 'PRACTICE', 'EXAM') DEFAULT 'THEORY',
ADD COLUMN lesson_config JSON;  -- Store type-specific config

-- lesson_config structure:
{
  "type": "THEORY" | "PRACTICE" | "EXAM",
  
  // THEORY config
  "theory": {
    "enable_try_run": boolean,
    "try_run_language": string,
    "try_run_starter_code": string
  },
  
  // PRACTICE config
  "practice": {
    "language": string,
    "starter_code": string,
    "test_cases": [
      {
        "id": number,
        "input": any,
        "expected_output": any,
        "is_visible": boolean,
        "points": number
      }
    ],
    "minimum_score": number,
    "allow_retry": boolean,
    "show_solution": boolean,
    "solution_code": string
  },
  
  // EXAM config
  "exam": {
    "questions": [
      {
        "id": number,
        "type": string,
        "question": string,
        "config": any,  // Type-specific config
        "points": number,
        "explanation": string
      }
    ],
    "minimum_score": number,
    "time_limit": number,
    "allow_retry": boolean,
    "max_attempts": number,
    "show_results_immediately": boolean,
    "show_correct_answers": boolean
  }
}

-- Update lesson_progress table
ALTER TABLE lesson_progress
ADD COLUMN completion_data JSON,
ADD COLUMN attempts INT DEFAULT 0,
ADD COLUMN score DECIMAL(5,2),
ADD COLUMN passed BOOLEAN DEFAULT FALSE;

-- completion_data structure:
{
  "type": "THEORY" | "PRACTICE" | "EXAM",
  
  // THEORY completion
  "theory": {
    "completed_at": timestamp,
    "time_spent": number
  },
  
  // PRACTICE completion
  "practice": {
    "submissions": [
      {
        "attempt": number,
        "code": string,
        "submitted_at": timestamp,
        "test_results": {
          "passed_tests": number,
          "total_tests": number,
          "score": number,
          "details": [...]
        }
      }
    ],
    "best_score": number,
    "passed": boolean
  },
  
  // EXAM completion
  "exam": {
    "attempts": [
      {
        "attempt": number,
        "started_at": timestamp,
        "submitted_at": timestamp,
        "answers": [...],
        "score": number,
        "passed": boolean
      }
    ],
    "best_score": number,
    "passed": boolean
  }
}
```

---

### **5.6 Implementation Timeline (2 tháng)**

**Tháng 1: Core Lesson Types & Navigation**
- Week 1-2: THEORY lesson type
  - Content blocks rendering
  - Try-run panel (optional)
  - Mark complete functionality
  
- Week 3-4: Navigation logic
  - Access control
  - Completion gates
  - Lock/unlock mechanism
  - Toast notifications

**Tháng 2: PRACTICE & EXAM Types**
- Week 1-2: PRACTICE lesson type
  - Code editor integration
  - Test cases runner
  - Auto-grading system
  - Results display
  
- Week 3-4: EXAM lesson type
  - Question types (5 types)
  - Exam taking flow
  - Auto-grading for all types
  - Results & review
  
**Polish & Testing:**
- Instructor settings panel
- UI/UX refinements
- Backend integration
- Testing & bug fixes

---

## 🎯 PHASE 6: ADVANCED QUIZ & ASSESSMENT (2 tháng)

### **6.1 Interactive Quiz System**

**Frontend Components:**
```typescript
// Components cần tạo
- QuizContainer.tsx         // Quiz container
- QuizQuestion.tsx          // Question component
- QuizTimer.tsx             // Timer component
- QuizProgress.tsx          // Progress indicator
- QuizResults.tsx           // Results display
- QuizReview.tsx            // Review answers
```

**Luồng vận hành người dùng:**

**1. Quiz Taking:**
- **Hệ thống hiển thị:** Interactive quiz interface with various question types
- **User action:** Answer questions, navigate between questions
- **UI Elements:** Timer, progress bar, question navigation

**2. Question Types:**
- **Multiple Choice:** Single/multiple correct answers
- **True/False:** Binary questions
- **Fill in the Blank:** Text input answers
- **Matching:** Drag and drop matching
- **Code Challenges:** Code editor with validation

**3. Quiz Results:**
- **Hệ thống hiển thị:** Detailed results with explanations
- **User action:** Review answers, view explanations, retake quiz
- **UI Response:** Score display, correct/incorrect indicators, study recommendations

---

### **6.2 Adaptive Assessment**

**AI-Powered Features:**

**1. Difficulty Adaptation:**
- **AI Algorithm:** Adjust question difficulty based on performance
- **User Experience:** Questions get easier/harder based on answers
- **UI Response:** Smooth difficulty transitions, confidence indicators

**2. Personalized Feedback:**
- **AI Analysis:** Identify knowledge gaps and learning patterns
- **User Feedback:** Specific recommendations for improvement
- **UI Elements:** Progress charts, skill gap analysis, study suggestions

**3. Assessment Analytics:**
- **Dashboard:** Comprehensive assessment performance tracking
- **User Action:** View detailed analytics, compare with peers
- **UI Response:** Interactive charts, performance trends, improvement suggestions

---

## 🎯 PHASE 7: NOTIFICATION & REMINDER SYSTEM (1 tháng)

### **7.1 Smart Notifications**

**Frontend Components:**
```typescript
// Components cần tạo
- NotificationCenter.tsx     // Notification center
- NotificationItem.tsx      // Individual notification
- NotificationSettings.tsx  // Notification preferences
- ToastNotification.tsx     // Toast notifications
- NotificationCenter.tsx     // Notification bell
```

**Luồng vận hành người dùng:**

**1. Notification Delivery:**
- **Hệ thống hiển thị:** Toast notifications for real-time alerts
- **User action:** Click notification for details, dismiss notifications
- **UI Response:** Smooth animations, notification badges

**2. Notification Center:**
- **Hệ thống hiển thị:** Centralized notification hub
- **User action:** View all notifications, filter by type, mark as read
- **UI Elements:** Notification list with timestamps, actions, previews

**3. Notification Types:**
- **Learning Reminders:** Study time reminders, assignment deadlines
- **Achievement Alerts:** New achievements unlocked, milestones reached
- **Social Updates:** Forum replies, group invitations, peer interactions
- **Course Updates:** New content available, instructor announcements

---

### **7.2 Personalized Reminders**

**AI-Powered Reminders:**

**1. Optimal Timing:**
- **AI Analysis:** Study patterns, engagement times, completion rates
- **User Experience:** Reminders at optimal times for maximum engagement
- **UI Response:** Contextual reminders with relevant information

**2. Content-Based Reminders:**
- **Smart Content:** Reminders related to current courses and progress
- **User Action:** Quick access to relevant content from reminders
- **UI Elements:** Course cards, lesson links, progress indicators

**3. Motivational Messages:**
- **AI Personalization:** Encouraging messages based on user progress
- **User Experience:** Positive reinforcement, achievement celebrations
- **UI Response:** Motivational quotes, progress celebrations, goal reminders

---
