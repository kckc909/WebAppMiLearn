// Lesson Builder Component Types and Interfaces

// Enhanced Block Types
export type BlockType = 
    | 'text'           // Rich text content
    | 'video'          // Video embed/upload
    | 'image'          // Image upload/display
    | 'document'       // Document upload (PDF, Word, etc.)
    | 'ide'            // Code editor with execution
    | 'quiz'           // Quiz/assessment
    | 'practice'       // Practice exercises
    | 'embed'          // External embeds
    | 'question-slot'  // Q&A slots
    | 'smart-file'     // Smart file handling
    | 'assignment'     // Assignment submission
    | 'discussion'     // Discussion forum
    | 'poll'           // Poll/voting
    | 'whiteboard'     // Interactive whiteboard
    | 'simulation';    // Interactive simulation

// Block Content Types
export interface BlockContent {
    text?: TextContent;
    video?: VideoContent;
    image?: ImageContent;
    document?: DocumentContent;
    ide?: IDEContent;
    quiz?: QuizContent;
    practice?: PracticeContent;
    embed?: EmbedContent;
    assignment?: AssignmentContent;
    discussion?: DiscussionContent;
    poll?: PollContent;
    whiteboard?: WhiteboardContent;
    simulation?: SimulationContent;
}

// Text Content
export interface TextContent {
    html: string;
    plainText: string;
    wordCount: number;
    readingTime: number; // minutes
}

// Video Content
export interface VideoContent {
    url: string;
    thumbnail?: string;
    duration: number; // seconds
    provider: 'youtube' | 'vimeo' | 'direct' | 'upload';
    autoplay?: boolean;
    showControls?: boolean;
    startTime?: number;
    endTime?: number;
}

// Image Content
export interface ImageContent {
    url: string;
    altText: string;
    width?: number;
    height?: number;
    caption?: string;
}

// Document Content
export interface DocumentContent {
    url: string;
    filename: string;
    fileSize: number;
    mimeType: string;
    pageCount?: number;
    downloadable?: boolean;
}

// IDE Content
export interface IDEContent {
    language: string;
    code: string;
    template?: string;
    readOnly?: boolean;
    height?: string;
    allowExecution?: boolean;
    testCases?: TestCase[];
}

// Enhanced Quiz Content
export interface QuizContent {
    id: string;
    title: string;
    description?: string;
    questions: QuizQuestion[];
    settings: QuizSettings;
    timeLimit?: number; // minutes
    attemptsAllowed: number;
    passingScore: number;
    shuffleQuestions?: boolean;
    showResults?: boolean;
    showCorrectAnswers?: boolean;
}

export interface QuizQuestion {
    id: string;
    type: QuizQuestionType;
    question: string;
    media?: QuestionMedia;
    options?: string[]; // For multiple choice
    correctAnswer: string | number | string[];
    explanation?: string;
    points: number;
    order: number;
}

export type QuizQuestionType = 
    | 'multiple-choice'
    | 'true-false'
    | 'text-input'
    | 'file-upload'
    | 'code-input'
    | 'fill-blank'
    | 'matching'
    | 'ordering'
    | 'essay';

export interface QuestionMedia {
    type: 'image' | 'video' | 'audio' | 'document';
    url: string;
    caption?: string;
}

export interface QuizSettings {
    allowReview: boolean;
    randomizeAnswers: boolean;
    showProgress: boolean;
    allowSkipping: boolean;
}

// Practice Content
export interface PracticeContent {
    title: string;
    description: string;
    instructions: string;
    exercises: PracticeExercise[];
    settings: PracticeSettings;
}

export interface PracticeExercise {
    id: string;
    type: 'coding' | 'simulation' | 'interactive' | 'drag-drop';
    title: string;
    description: string;
    instructions: string;
    startingCode?: string;
    solution?: string;
    hints?: string[];
    validation?: ValidationRule[];
    points: number;
}

export interface ValidationRule {
    type: 'output' | 'code' | 'performance';
    rule: string;
    expected: any;
    tolerance?: number;
}

export interface PracticeSettings {
    allowHints: boolean;
    showSolution: boolean;
    requireCompletion: boolean;
    timeLimit?: number;
}

// Embed Content
export interface EmbedContent {
    url: string;
    type: 'iframe' | 'script' | 'widget' | 'custom';
    width?: string;
    height?: string;
    sandbox?: boolean;
    allowFullscreen?: boolean;
    customParams?: Record<string, any>;
}

// Assignment Content
export interface AssignmentContent {
    title: string;
    description: string;
    instructions: string;
    submissionType: SubmissionType;
    dueDate?: string;
    maxFileSize?: number;
    allowedFileTypes?: string[];
    rubric?: Rubric;
    resources?: Resource[];
}

export type SubmissionType = 
    | 'text'
    | 'file-upload'
    | 'code'
    | 'link'
    | 'multiple';

export interface Rubric {
    criteria: RubricCriteria[];
    totalPoints: number;
}

export interface RubricCriteria {
    id: string;
    name: string;
    description: string;
    points: number;
    levels: RubricLevel[];
}

export interface RubricLevel {
    name: string;
    description: string;
    points: number;
}

export interface Resource {
    id: string;
    title: string;
    type: 'file' | 'link' | 'video' | 'document';
    url: string;
    description?: string;
}

// Discussion Content
export interface DiscussionContent {
    title: string;
    prompt: string;
    settings: DiscussionSettings;
    moderationEnabled?: boolean;
    allowAttachments?: boolean;
}

export interface DiscussionSettings {
    allowReplies: boolean;
    requireApproval: boolean;
    threadSubscription: boolean;
}

// Poll Content
export interface PollContent {
    question: string;
    options: PollOption[];
    settings: PollSettings;
    endDate?: string;
}

export interface PollOption {
    id: string;
    text: string;
    votes: number;
}

export interface PollSettings {
    allowMultipleChoice: boolean;
    showResults: boolean;
    anonymousVoting: boolean;
}

// Whiteboard Content
export interface WhiteboardContent {
    initialData?: any;
    tools: WhiteboardTools;
    collaboration: boolean;
    autoSave: boolean;
}

export interface WhiteboardTools {
    pen: boolean;
    eraser: boolean;
    shapes: boolean;
    text: boolean;
    images: boolean;
}

// Simulation Content
export interface SimulationContent {
    type: 'physics' | 'chemistry' | 'math' | 'custom';
    config: SimulationConfig;
    parameters: SimulationParameter[];
}

export interface SimulationConfig {
    url?: string;
    embedCode?: string;
    fullscreenAllowed: boolean;
}

export interface SimulationParameter {
    name: string;
    type: 'slider' | 'input' | 'select';
    value: any;
    min?: number;
    max?: number;
    options?: string[];
}

export interface TestCase {
    id: string;
    input: string;
    expectedOutput: string;
    description?: string;
}

export interface LessonBlock {
    id: number;
    type: BlockType;
    content: BlockContent;
    slot_id: string;
    order_index: number;
    metadata?: BlockMetadata;
    settings?: BlockSettings;
    created_at?: string;
    updated_at?: string;
    ai_generated?: boolean;
    ai_confidence?: number;
}

// Block Metadata
export interface BlockMetadata {
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedTime?: number; // minutes
    prerequisites?: string[];
    tags?: string[];
    objectives?: string[];
    accessibility?: AccessibilityFeatures;
}

export interface AccessibilityFeatures {
    captionAvailable: boolean;
    screenReaderFriendly: boolean;
    keyboardNavigable: boolean;
    highContrastSupported: boolean;
}

// Block Settings
export interface BlockSettings {
    // Visual Settings
    padding?: string;
    backgroundColor?: string;
    borderRadius?: string;
    textAlign?: 'left' | 'center' | 'right';
    flexGrow?: boolean;
    isSticky?: boolean;
    
    // Type-specific Settings
    autoplay?: boolean;
    showControls?: boolean;
    language?: string;
    readOnly?: boolean;
    height?: string;
    points?: number;
    altText?: string;
    
    // Advanced Settings
    conditional?: ConditionalSettings;
    analytics?: AnalyticsSettings;
}

export interface ConditionalSettings {
    showIf?: string; // condition expression
    hideIf?: string;
}

export interface AnalyticsSettings {
    trackEngagement: boolean;
    trackCompletion: boolean;
    customEvents?: string[];
}

export interface LessonSlot {
    id: string;
    region: string;
    order_index: number;
    blocks?: LessonBlock[];
}

export interface LessonContent {
    id: string;
    lesson_id: string;
    layout_type: string;
    slots: LessonSlot[];
    created_at?: string;
    updated_at?: string;
}

export interface LessonMetadata {
    id: string;
    lesson_id: string;
    title: string;
    description?: string;
    duration?: number;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    tags?: string[];
    objectives?: string[];
    prerequisites?: string[];
    resources?: Resource[];
    accessibility?: AccessibilityFeatures;
    estimatedTime?: number;
    is_published?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface LessonSettings {
    title: string;
    description?: string;
    layout: LayoutType;
    duration?: number;
    difficulty?: string;
    tags?: string[];
    is_published?: boolean;
    allowPreview?: boolean;
    requireCompletion?: boolean;
    allowDownload?: boolean;
}

export type LayoutType = 
    | 'single'         // Full-width single column
    | 'split'          // Two equal columns (50-50)
    | 'sidebar-left'   // Narrow left sidebar + main content
    | 'sidebar-right'  // Main content + narrow right sidebar
    | 'grid'           // 2x2 grid layout
    | 'stacked'        // Hero area on top + content below
    | 'focus'          // Centered content with max-width
    | 'custom';        // User-defined layout

export type LessonStatus = 
    | 'draft'
    | 'pending_review'
    | 'approved'
    | 'rejected'
    | 'published'
    | 'archived';

export interface LessonVersion {
    version: string;
    parent_lesson_id?: string; // For version management
    change_log?: string;
    created_by: string;
    created_at: string;
    is_current: boolean;
}

export interface CourseVersion {
    version: string;
    parent_course_id?: string;
    change_log?: string;
    created_by: string;
    created_at: string;
    is_current: boolean;
    review_status?: ReviewStatus;
}

export interface ReviewStatus {
    reviewed_by?: string;
    reviewed_at?: string;
    status: 'pending' | 'approved' | 'rejected';
    feedback?: string;
    ai_review?: AIReview;
}

// Course-related types for lesson builder
export interface Course {
    id: string;
    title: string;
    description: string;
    instructor_id: string;
    category_id: string;
    status: CourseStatus;
    metadata: CourseMetadata;
    sections: CourseSection[];
    version: CourseVersion;
    settings: CourseSettings;
    analytics?: CourseAnalytics;
    created_at: string;
    updated_at: string;
}

export interface CourseSection {
    id: string;
    course_id: string;
    title: string;
    description?: string;
    order_index: number;
    lessons: Lesson[];
    settings?: SectionSettings;
    ai_generated?: boolean;
    ai_confidence?: number;
}

export interface SectionSettings {
    isOptional: boolean;
    prerequisites?: string[];
    estimatedTime?: number;
    allowPreview?: boolean;
}

export interface CourseMetadata {
    title: string;
    description: string;
    shortDescription?: string;
    language: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    duration?: number; // total minutes
    tags: string[];
    objectives?: string[];
    targetAudience?: string[];
    requirements?: string[];
    thumbnail?: string;
    previewVideo?: string;
    price?: number;
    currency?: string;
}

export interface CourseSettings {
    allowPreview: boolean;
    requireEnrollmentApproval: boolean;
    selfPaced: boolean;
    certificateEnabled: boolean;
    discussionEnabled: boolean;
    resourcesDownloadable: boolean;
    maxStudents?: number;
    startDate?: string;
    endDate?: string;
}

export type CourseStatus = 
    | 'draft'
    | 'pending_review'
    | 'approved'
    | 'rejected'
    | 'published'
    | 'archived'
    | 'suspended';

export interface CourseAnalytics {
    totalEnrollments: number;
    activeStudents: number;
    completionRate: number;
    averageRating: number;
    totalRevenue: number;
    lastUpdated: string;
}

// AI Generation System
export interface AIGenerationRequest {
    id: string;
    user_id: string;
    type: GenerationType;
    source: GenerationSource;
    parameters: GenerationParameters;
    status: GenerationStatus;
    result?: GenerationResult;
    created_at: string;
    updated_at: string;
}

export type GenerationType = 
    | 'full_course'
    | 'lesson'
    | 'quiz'
    | 'assignment'
    | 'content_enhancement'
    | 'layout_suggestion';

export interface GenerationSource {
    type: 'document' | 'video' | 'website' | 'link' | 'text' | 'existing_content';
    url?: string;
    content?: string;
    files?: UploadedFile[];
}

export interface UploadedFile {
    id: string;
    filename: string;
    url: string;
    size: number;
    mimeType: string;
}

export interface GenerationParameters {
    targetAudience?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedDuration?: number;
    includeQuiz?: boolean;
    includeAssignment?: boolean;
    language?: string;
    customInstructions?: string;
    existingStructure?: CourseStructure;
}

export interface CourseStructure {
    sections: { title: string; lessons: string[] }[];
}

export type GenerationStatus = 
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'
    | 'cancelled';

export interface GenerationResult {
    course?: Course;
    lesson?: Lesson;
    quiz?: QuizContent;
    assignment?: AssignmentContent;
    confidence: number;
    processingTime: number;
    tokensUsed: number;
    suggestions?: string[];
    warnings?: string[];
}

// Approval Workflow
export interface ApprovalRequest {
    id: string;
    course_id: string;
    version_id: string;
    requested_by: string;
    type: ApprovalType;
    status: ApprovalStatus;
    submitted_at: string;
    reviewed_at?: string;
    reviewed_by?: string;
    feedback?: ApprovalFeedback;
    ai_review?: AIReview;
}

export type ApprovalType = 
    | 'new_course'
    | 'course_update'
    | 'version_update'
    | 'content_change';

export type ApprovalStatus = 
    | 'pending'
    | 'under_review'
    | 'approved'
    | 'rejected'
    | 'needs_revision';

export interface ApprovalFeedback {
    overall_rating?: number;
    comments: string;
    specific_feedback: SpecificFeedback[];
    required_changes?: string[];
    suggestions?: string[];
}

export interface SpecificFeedback {
    section: string;
    type: 'content' | 'structure' | 'quality' | 'technical';
    rating: number;
    comment: string;
    action_required?: boolean;
}

export interface AIReview {
    score: number;
    issues: ReviewIssue[];
    suggestions: ReviewSuggestion[];
    approved: boolean;
    reviewed_at: string;
}

export interface ReviewIssue {
    type: 'content' | 'structure' | 'quality' | 'compliance';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    location?: string;
    suggestion?: string;
}

export interface ReviewSuggestion {
    type: 'enhancement' | 'correction' | 'addition' | 'removal';
    description: string;
    priority: 'low' | 'medium' | 'high';
    estimatedEffort?: number; // minutes
}

// Notification System
export interface Notification {
    id: string;
    user_id: string;
    type: NotificationType;
    title: string;
    message: string;
    data?: NotificationData;
    read: boolean;
    created_at: string;
    expires_at?: string;
}

export type NotificationType = 
    | 'course_approved'
    | 'course_rejected'
    | 'course_updated'
    | 'review_requested'
    | 'assignment_submitted'
    | 'quiz_completed'
    | 'discussion_reply'
    | 'system_announcement';

export interface NotificationData {
    course_id?: string;
    lesson_id?: string;
    approval_request_id?: string;
    action_url?: string;
    metadata?: Record<string, any>;
}

// Enhanced Component Props
export interface EnhancedLessonBuilderProps {
    courseId: string;
    lessonId?: string;
    mode: 'create' | 'edit' | 'review' | 'preview';
    aiEnabled?: boolean;
    collaborationEnabled?: boolean;
    onSave?: (lesson: Lesson) => void;
    onPublish?: (lesson: Lesson) => void;
    onSubmitForReview?: (lesson: Lesson) => void;
}

export interface AIAssistantProps {
    enabled: boolean;
    context: 'course' | 'lesson' | 'quiz' | 'assignment';
    onGenerate?: (request: AIGenerationRequest) => void;
    onEnhance?: (content: any) => void;
    onSuggest?: (type: string) => void;
}

export interface VersionControlProps {
    currentVersion: string;
    versions: CourseVersion[];
    onSwitchVersion?: (version: string) => void;
    onCompareVersions?: (v1: string, v2: string) => void;
    onRestoreVersion?: (version: string) => void;
}

export interface CollaborationProps {
    enabled: boolean;
    users: Collaborator[];
    currentUser: string;
    onChange?: (change: CollaborationChange) => void;
    onComment?: (comment: Comment) => void;
}

export interface Collaborator {
    id: string;
    name: string;
    email: string;
    role: 'owner' | 'editor' | 'reviewer' | 'viewer';
    status: 'online' | 'offline' | 'away';
    lastSeen?: string;
}

export interface CollaborationChange {
    id: string;
    user_id: string;
    type: 'add' | 'edit' | 'delete' | 'move';
    target: string;
    data: any;
    timestamp: string;
}

export interface Comment {
    id: string;
    user_id: string;
    content: string;
    target: string;
    resolved: boolean;
    replies?: Comment[];
    created_at: string;
}

// Utility Interfaces
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
    metadata?: Record<string, any>;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
}

export interface SearchParams {
    query?: string;
    filters?: Record<string, any>;
    sort?: string;
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}

export interface ExportOptions {
    format: 'pdf' | 'word' | 'html' | 'json' | 'scorm';
    includeMedia: boolean;
    includeAnalytics: boolean;
    version?: string;
}

// Constants
export const BLOCK_TYPES = {
    TEXT: 'text',
    VIDEO: 'video',
    IMAGE: 'image',
    DOCUMENT: 'document',
    IDE: 'ide',
    QUIZ: 'quiz',
    PRACTICE: 'practice',
    EMBED: 'embed',
    QUESTION_SLOT: 'question-slot',
    SMART_FILE: 'smart-file',
    ASSIGNMENT: 'assignment',
    DISCUSSION: 'discussion',
    POLL: 'poll',
    WHITEBOARD: 'whiteboard',
    SIMULATION: 'simulation'
} as const;

export const LAYOUT_TYPES = {
    SINGLE: 'single',
    SPLIT: 'split',
    SIDEBAR_LEFT: 'sidebar-left',
    SIDEBAR_RIGHT: 'sidebar-right',
    GRID: 'grid',
    STACKED: 'stacked',
    FOCUS: 'focus',
    CUSTOM: 'custom'
} as const;

export const LESSON_STATUSES = {
    DRAFT: 'draft',
    PENDING_REVIEW: 'pending_review',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    PUBLISHED: 'published',
    ARCHIVED: 'archived'
} as const;

export const COURSE_STATUSES = {
    DRAFT: 'draft',
    PENDING_REVIEW: 'pending_review',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    PUBLISHED: 'published',
    ARCHIVED: 'archived',
    SUSPENDED: 'suspended'
} as const;

export interface BlockProperty {
    key: string;
    label: string;
    type: 'text' | 'number' | 'boolean' | 'select' | 'textarea' | 'color' | 'file';
    value: any;
    options?: string[];
    validation?: {
        required?: boolean;
        min?: number;
        max?: number;
        pattern?: string;
    };
}

export interface ConfirmationModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel?: () => void;
}

export interface LessonBuilderState {
    selectedBlockId: number | null;
    selectedSectionId: string | null;
    selectedLessonId: string | null;
    isLessonSettingsOpen: boolean;
    isPreviewMode: boolean;
    isSaving: boolean;
    activeDragBlock: LessonBlock | null;
    hasUnsavedChanges: boolean;
    aiGenerating?: boolean;
    collaborationMode?: boolean;
    version?: string;
}

// Add Lesson interface for completeness
export interface Lesson {
    id: string;
    title: string;
    description?: string;
    content: LessonContent;
    metadata: LessonMetadata;
    settings: LessonSettings;
    status: LessonStatus;
    version: LessonVersion;
    ai_generated?: boolean;
    ai_confidence?: number;
    created_at: string;
    updated_at: string;
}

export interface DragHandleProps {
    id: string;
    disabled?: boolean;
}

export interface DropZoneProps {
    id: string;
    onDrop: (item: any) => void;
    disabled?: boolean;
    children?: React.ReactNode;
}

export interface BlockToolbarProps {
    block: LessonBlock;
    onEdit: (block: LessonBlock) => void;
    onDelete: (blockId: number) => void;
    onDuplicate: (block: LessonBlock) => void;
    onMove: (blockId: number, direction: 'up' | 'down') => void;
}

export interface PropertyPanelProps {
    block: LessonBlock | null;
    onUpdate: (blockId: number, updates: Partial<LessonBlock>) => void;
    onClose: () => void;
}

export interface LessonSettingsPanelProps {
    lessonId: string;
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (updates: Partial<LessonSettings>) => void;
}

export interface SectionSettingsPanelProps {
    sectionId: string;
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (updates: any) => void;
}

export interface MenuSidebarProps {
    courseData: any;
    activeLessonId: string;
    currentLayoutType: string;
    templates: Record<string, any>;
    onSelectLesson: (lessonId: string) => void;
    onSelectSection: (sectionId: string) => void;
    onAddSection: () => void;
    onAddLesson: (sectionId: string) => void;
    onUpdateLesson: (updates: any) => void;
}

export interface SlotBasedCanvasProps {
    lessonId: string;
    layout: any;
    blocks: LessonBlock[];
    selectedBlockId: number | null;
    onBlockSelect: (blockId: number) => void;
    onBlockUpdate: (blockId: number, updates: Partial<LessonBlock>) => void;
    onBlockDelete: (blockId: number) => void;
    onBlockMove: (blockId: number, fromSlot: string, toSlot: string, newIndex: number) => void;
    onBlockAdd: (slotId: string, blockType: string, index: number) => void;
    isPreviewMode?: boolean;
}

export interface LessonBuilderHeaderProps {
    courseTitle: string;
    lessonTitle?: string;
    isSaving: boolean;
    hasUnsavedChanges: boolean;
    onBack: () => void;
    onSave: () => void;
    onPreviewToggle: () => void;
    isPreviewMode: boolean;
}
