import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateExamDto, UpdateExamDto, CreateQuestionDto, UpdateQuestionDto, CreateExamSubmissionDto } from './exams.dto.js';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) { }

  async createExam(data: CreateExamDto) {
    return this.prisma.exams.create({ data });
  }

  async findAllExams() {
    return this.prisma.exams.findMany({ include: { lessons: true, questions: true } });
  }

  async findExamById(id: number) {
    return this.prisma.exams.findUnique({ where: { id }, include: { lessons: true, questions: true } });
  }

  async updateExam(id: number, data: UpdateExamDto) {
    return this.prisma.exams.update({ where: { id }, data });
  }

  async deleteExam(id: number) {
    return this.prisma.exams.delete({ where: { id } });
  }

  async createQuestion(data: CreateQuestionDto) {
    return this.prisma.questions.create({ data });
  }

  async findAllQuestions() {
    return this.prisma.questions.findMany({ include: { exams: true } });
  }

  async findQuestionById(id: number) {
    return this.prisma.questions.findUnique({ where: { id }, include: { exams: true } });
  }

  async updateQuestion(id: number, data: UpdateQuestionDto) {
    return this.prisma.questions.update({ where: { id }, data });
  }

  async deleteQuestion(id: number) {
    return this.prisma.questions.delete({ where: { id } });
  }

  async createSubmission(data: CreateExamSubmissionDto) {
    return this.prisma.quiz_attempts.create({
      data: {
        quiz_id: data.exam_id,
        quiz_type: 'EXAM',
        user_id: data.student_id,
        answers: data.submission_data,
        score: data.score,
        passed: data.score >= 70, // Default passing score
        feedback: data.feedback,
      }
    });
  }

  async findAllSubmissions() {
    return this.prisma.quiz_attempts.findMany({
      where: { quiz_type: 'EXAM' },
      include: { lessons: true, users: true }
    });
  }

  async findSubmissionById(id: number) {
    return this.prisma.quiz_attempts.findUnique({
      where: { id },
      include: { lessons: true, users: true }
    });
  }
}
