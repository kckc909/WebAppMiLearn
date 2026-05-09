import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { SubmitExamDto, ExamResultDto } from './lessons.dto.js';

@Injectable()
export class ExamService {
  constructor(private prisma: PrismaService) {}

  /**
   * Grade exam answers
   */
  async gradeExam(
    answers: Record<number, any>,
    questions: any[],
  ): Promise<ExamResultDto> {
    let earnedPoints = 0;
    let totalPoints = 0;
    let correctAnswers = 0;
    const results: Array<{
      questionId: number;
      userAnswer: any;
      isCorrect: boolean;
      pointsEarned: number;
      pointsPossible: number;
    }> = [];

    for (const question of questions) {
      const userAnswer = answers[question.id];
      const questionPoints = question.points || 0;
      totalPoints += questionPoints;

      let isCorrect = false;
      let pointsEarned = 0;

      // Grade based on question type
      switch (question.type) {
        case 'multiple_choice':
          isCorrect = this.gradeMultipleChoice(userAnswer, question.config);
          break;
        case 'true_false':
          isCorrect = this.gradeTrueFalse(userAnswer, question.config);
          break;
        case 'fill_blank':
          isCorrect = this.gradeFillBlank(userAnswer, question.config);
          break;
        case 'code':
          isCorrect = this.gradeCode(userAnswer, question.config);
          break;
        case 'short_answer':
          isCorrect = this.gradeShortAnswer(userAnswer, question.config);
          break;
        default:
          isCorrect = false;
      }

      if (isCorrect) {
        correctAnswers++;
        pointsEarned = questionPoints;
        earnedPoints += pointsEarned;
      }

      results.push({
        questionId: question.id,
        userAnswer,
        isCorrect,
        pointsEarned,
        pointsPossible: questionPoints,
      });
    }

    const score = totalPoints > 0 ? (earnedPoints / totalPoints) * 100 : 0;
    const passed = false; // Will be determined by minimum_score in submitExam

    return {
      score,
      passed,
      earnedPoints,
      totalPoints,
      correctAnswers,
      totalQuestions: questions.length,
      results,
    };
  }

  /**
   * Grade multiple choice question
   */
  private gradeMultipleChoice(userAnswer: any, config: any): boolean {
    if (!userAnswer || !config.correct_answer) return false;
    
    if (Array.isArray(config.correct_answer)) {
      // Multiple correct answers
      if (!Array.isArray(userAnswer)) return false;
      const sortedUser = [...userAnswer].sort();
      const sortedCorrect = [...config.correct_answer].sort();
      return JSON.stringify(sortedUser) === JSON.stringify(sortedCorrect);
    } else {
      // Single correct answer
      return userAnswer === config.correct_answer;
    }
  }

  /**
   * Grade true/false question
   */
  private gradeTrueFalse(userAnswer: any, config: any): boolean {
    if (typeof userAnswer !== 'boolean') return false;
    return userAnswer === config.correct_answer;
  }

  /**
   * Grade fill in the blank question
   */
  private gradeFillBlank(userAnswer: any, config: any): boolean {
    if (!userAnswer || !config.correct_answers) return false;

    const normalizedAnswer = String(userAnswer).trim().toLowerCase();
    const correctAnswers = config.correct_answers.map((ans: string) =>
      ans.trim().toLowerCase(),
    );

    return correctAnswers.includes(normalizedAnswer);
  }

  /**
   * Grade code question
   * TODO: Integrate with actual code execution service
   */
  private gradeCode(userAnswer: any, config: any): boolean {
    if (!userAnswer || !config.test_cases) return false;

    // Mock implementation - replace with actual code execution
    // This should run the code against test cases
    const allTestsPassed = config.test_cases.every((testCase: any) => {
      // Mock: randomly pass/fail
      return Math.random() > 0.2;
    });

    return allTestsPassed;
  }

  /**
   * Grade short answer question
   */
  private gradeShortAnswer(userAnswer: any, config: any): boolean {
    if (!userAnswer || !config.keywords) return false;

    const normalizedAnswer = String(userAnswer).trim().toLowerCase();
    const keywords = config.keywords.map((kw: string) => kw.trim().toLowerCase());

    // Check if answer contains all required keywords
    const requiredKeywords = keywords.filter((kw: string) => kw.startsWith('*'));
    const optionalKeywords = keywords.filter((kw: string) => !kw.startsWith('*'));

    const hasAllRequired = requiredKeywords.every((kw: string) =>
      normalizedAnswer.includes(kw.replace('*', '')),
    );

    if (!hasAllRequired) return false;

    // Check if answer contains at least one optional keyword
    if (optionalKeywords.length > 0) {
      const hasOptional = optionalKeywords.some((kw: string) =>
        normalizedAnswer.includes(kw),
      );
      return hasOptional;
    }

    return true;
  }

  /**
   * Submit exam attempt
   */
  async submitExam(dto: SubmitExamDto) {
    // Get lesson config
    const lesson = await this.prisma.lessons.findUnique({
      where: { id: dto.lesson_id },
    });

    if (!lesson || lesson.lesson_type !== 'EXAM') {
      throw new Error('Invalid exam lesson');
    }

    const examConfig = (lesson.lesson_config as any)?.exam;
    if (!examConfig || !examConfig.questions) {
      throw new Error('Exam configuration not found');
    }

    // Check max attempts
    if (examConfig.max_attempts) {
      const attemptCount = await this.prisma.quiz_attempts.count({
        where: {
          user_id: dto.user_id,
          quiz_id: dto.lesson_id,
          quiz_type: 'LESSON_QUIZ',
        },
      });

      if (attemptCount >= examConfig.max_attempts) {
        throw new Error('Maximum attempts reached');
      }
    }

    // Grade exam
    const gradeResult = await this.gradeExam(dto.answers, examConfig.questions);
    const minimumScore = examConfig.minimum_score || 70;
    const passed = gradeResult.score >= minimumScore;

    // Save attempt
    const attempt = await this.prisma.quiz_attempts.create({
      data: {
        quiz_id: dto.lesson_id,
        quiz_type: 'LESSON_QUIZ',
        lesson_id: dto.lesson_id,
        user_id: dto.user_id,
        answers: dto.answers as any,
        score: gradeResult.score,
        passed,
        time_spent: dto.time_spent || 0,
        started_at: new Date(Date.now() - (dto.time_spent || 0) * 1000),
      },
    });

    // Update lesson progress if passed
    if (passed) {
      await this.updatelesson_progress(
        dto.user_id,
        dto.lesson_id,
        gradeResult.score,
        gradeResult,
      );
    }

    return {
      success: true,
      data: {
        attempt_id: attempt.id,
        ...gradeResult,
        passed,
        show_results: examConfig.show_results_immediately !== false,
        show_correct_answers: examConfig.show_correct_answers === true,
      },
    };
  }

  /**
   * Get exam attempts for a user
   */
  async getUserAttempts(userId: number, lessonId: number) {
    const attempts = await this.prisma.quiz_attempts.findMany({
      where: {
        user_id: userId,
        lesson_id: lessonId,
        quiz_type: 'LESSON_QUIZ',
      },
      orderBy: {
        submitted_at: 'desc',
      },
    });

    return {
      success: true,
      data: attempts,
    };
  }

  /**
   * Get best attempt for a user
   */
  async getBestAttempt(userId: number, lessonId: number) {
    const attempt = await this.prisma.quiz_attempts.findFirst({
      where: {
        user_id: userId,
        lesson_id: lessonId,
        quiz_type: 'LESSON_QUIZ',
      },
      orderBy: {
        score: 'desc',
      },
    });

    return {
      success: true,
      data: attempt,
    };
  }

  /**
   * Update lesson progress after successful exam
   */
  private async updatelesson_progress(
    userId: number,
    lessonId: number,
    score: number,
    gradeResult: ExamResultDto,
  ) {
    // Find enrollment
    const lesson = await this.prisma.lessons.findUnique({
      where: { id: lessonId },
      include: {
        sections: {
          include: {
            courses: true,
          },
        },
      },
    });

    if (!lesson) {
      return;
    }

    const enrollment = await this.prisma.course_enrollments.findFirst({
      where: {
        student_id: userId,
        course_id: lesson.sections.courses.id,
      },
    });

    if (!enrollment) {
      return;
    }

    // Update or create lesson progress
    const existingProgress = await this.prisma.lesson_progress.findFirst({
      where: {
        enrollment_id: enrollment.id,
        lesson_id: lessonId,
      },
    });

    const completionData = {
      type: 'exam',
      attempts: [
        {
          submitted_at: new Date(),
          score,
          results: gradeResult.results,
        },
      ],
      best_score: score,
      passed: true,
    } as any;

    if (existingProgress) {
      await this.prisma.lesson_progress.update({
        where: { id: existingProgress.id },
        data: {
          is_completed: true,
          progress: 100,
          completion_data: completionData,
          attempts: (existingProgress.attempts || 0) + 1,
          score,
          passed: true,
        },
      });
    } else {
      await this.prisma.lesson_progress.create({
        data: {
          enrollment_id: enrollment.id,
          lesson_id: lessonId,
          is_completed: true,
          progress: 100,
          completion_data: completionData,
          attempts: 1,
          score,
          passed: true,
        },
      });
    }
  }
}
