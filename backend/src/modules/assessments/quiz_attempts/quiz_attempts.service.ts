import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateQuizAttemptDto, UpdateQuizAttemptDto } from './quiz_attempts.dto.js';

@Injectable()
export class QuizAttemptService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateQuizAttemptDto) {
    return this.prisma.quiz_attempts.create({ 
      data: {
        quiz_id: data.exam_id,
        quiz_type: 'EXAM',
        user_id: data.student_id,
        answers: data.submission_data,
        score: data.score,
        passed: data.score >= 70,
        feedback: data.feedback,
      }
    });
  }

  async findAll() {
    return this.prisma.quiz_attempts.findMany({ 
      where: { quiz_type: 'EXAM' },
      include: { lessons: true, users: true } 
    });
  }

  async findById(id: number) {
    return this.prisma.quiz_attempts.findUnique({
      where: { id },
      include: { lessons: true, users: true },
    });
  }

  async findByExamId(examId: number) {
    return this.prisma.quiz_attempts.findMany({
      where: { 
        quiz_id: examId,
        quiz_type: 'EXAM'
      },
      include: { users: true },
    });
  }

  async findByStudentId(studentId: number) {
    return this.prisma.quiz_attempts.findMany({
      where: { 
        user_id: studentId,
        quiz_type: 'EXAM'
      },
      include: { lessons: true },
    });
  }

  async update(id: number, data: UpdateQuizAttemptDto) {
    const updateData: any = {};
    if (data.score !== undefined) {
      updateData.score = data.score;
      updateData.passed = data.score >= 70; // Recalculate passed status
    }
    if (data.feedback !== undefined) {
      updateData.feedback = data.feedback;
    }
    return this.prisma.quiz_attempts.update({ 
      where: { id }, 
      data: updateData
    });
  }

  async delete(id: number) {
    return this.prisma.quiz_attempts.delete({ where: { id } });
  }
}
