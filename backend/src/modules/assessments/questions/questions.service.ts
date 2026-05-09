import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateQuestionDto, UpdateQuestionDto } from './questions.dto.js';

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateQuestionDto) {
    return this.prisma.questions.create({ data });
  }

  async findAll() {
    return this.prisma.questions.findMany({ include: { exams: true } });
  }

  async findById(id: number) {
    return this.prisma.questions.findUnique({ where: { id }, include: { exams: true } });
  }

  async findByExamId(examId: number) {
    return this.prisma.questions.findMany({ where: { exam_id: examId } });
  }

  async update(id: number, data: UpdateQuestionDto) {
    return this.prisma.questions.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.questions.delete({ where: { id } });
  }
}
