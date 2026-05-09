import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { SubmitPracticeDto, PracticeTestResult } from './lessons.dto.js';

@Injectable()
export class PracticeService {
  constructor(private prisma: PrismaService) {}

  /**
   * Run test cases for practice code
   * TODO: Integrate with actual code execution service
   */
  async runTests(code: string, language: string, testCases: any[]): Promise<PracticeTestResult[]> {
    // Mock implementation - replace with actual code execution service
    // This should call a sandboxed code execution API
    
    const results: PracticeTestResult[] = testCases.map((testCase) => {
      // Mock: randomly pass/fail for now
      const passed = Math.random() > 0.3;
      
      return {
        testId: testCase.id,
        passed,
        input: testCase.input,
        expectedOutput: testCase.expected_output,
        actualOutput: passed ? testCase.expected_output : null,
        executionTime: Math.random() * 100,
        error: passed ? undefined : 'Mock error: Output does not match expected',
      };
    });

    return results;
  }

  /**
   * Submit practice solution
   */
  async submitPractice(dto: SubmitPracticeDto) {
    // Get lesson config
    const lesson = await this.prisma.lessons.findUnique({
      where: { id: dto.lesson_id },
    });

    if (!lesson || lesson.lesson_type !== 'PRACTICE') {
      throw new Error('Invalid practice lesson');
    }

    const practiceConfig = (lesson.lesson_config as any)?.practice;
    if (!practiceConfig) {
      throw new Error('Practice configuration not found');
    }

    // Run tests
    const testResults = await this.runTests(
      dto.code,
      dto.language,
      practiceConfig.test_cases,
    );

    // Calculate score
    const passedTests = testResults.filter((r) => r.passed).length;
    const totalTests = testResults.length;
    const score = (passedTests / totalTests) * 100;
    const minimumScore = practiceConfig.minimum_score || 100;
    const passed = score >= minimumScore;

    // Save submission
    const submission = await this.prisma.quiz_attempts.create({
      data: {
        quiz_id: dto.lesson_id,
        quiz_type: 'PRACTICE',
        lesson_id: dto.lesson_id,
        user_id: dto.user_id,
        code: dto.code,
        language: dto.language,
        test_results: testResults as any,
        score,
        passed,
      },
    });

    // Update lesson progress if passed
    if (passed) {
      await this.updatelesson_progress(dto.user_id, dto.lesson_id, score, testResults);
    }

    return {
      success: true,
      data: {
        submission_id: submission.id,
        score,
        passed,
        passedTests,
        totalTests,
        testResults,
      },
    };
  }

  /**
   * Get practice submissions for a user
   */
  async getUserSubmissions(userId: number, lessonId: number) {
    const submissions = await this.prisma.quiz_attempts.findMany({
      where: {
        user_id: userId,
        lesson_id: lessonId,
        quiz_type: 'PRACTICE',
      },
      orderBy: {
        submitted_at: 'desc',
      },
    });

    return {
      success: true,
      data: submissions,
    };
  }

  /**
   * Get best submission for a user
   */
  async getBestSubmission(userId: number, lessonId: number) {
    const submission = await this.prisma.quiz_attempts.findFirst({
      where: {
        user_id: userId,
        lesson_id: lessonId,
        quiz_type: 'PRACTICE',
      },
      orderBy: {
        score: 'desc',
      },
    });

    return {
      success: true,
      data: submission,
    };
  }

  /**
   * Update lesson progress after successful practice
   */
  private async updatelesson_progress(
    userId: number,
    lessonId: number,
    score: number,
    testResults: PracticeTestResult[],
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
      type: 'practice',
      submissions: [
        {
          submitted_at: new Date(),
          test_results: testResults,
          score,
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
