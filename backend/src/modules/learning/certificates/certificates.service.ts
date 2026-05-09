import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateCertificateDto, ClaimCertificateDto } from './certificates.dto.js';

@Injectable()
export class CertificatesService {
  constructor(private readonly prisma: PrismaService) {}

  // Get all certificates by student
  async getByStudent(studentId: number) {
    const certificates = await this.prisma.certificates.findMany({
      where: { student_id: studentId },
      include: {
        courses: {
          select: {
            id: true,
            title: true,
            users_courses_instructor_idTousers: {
              select: {
                id: true,
                full_name: true,
              },
            },
            course_categories: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      orderBy: { issued_at: 'desc' },
    });

    // Transform to match frontend expectations
    return certificates.map((cert) => ({
      id: cert.id,
      courseId: cert.course_id,
      courseTitle: cert.courses.title,
      users_courses_instructor_idTousers: cert.courses.users_courses_instructor_idTousers.full_name,
      instructorName: cert.courses.users_courses_instructor_idTousers.full_name,
      course_categories: cert.courses.course_categories?.name || 'Chưa phân loại',
      issuedDate: cert.issued_at,
      certificateCode: cert.certificate_code,
      certificateUrl: cert.certificate_url || '',
      verificationUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-certificate/${cert.certificate_code}`,
      user_id: cert.student_id,
      studentId: cert.student_id,
    }));
  }

  // Get certificate by ID
  async getById(id: number) {
    const certificate = await this.prisma.certificates.findUnique({
      where: { id },
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          },
        },
      },
    });

    if (!certificate) {
      throw new NotFoundException(`Certificate with ID ${id} not found`);
    }

    return certificate;
  }

  // Create certificate
  async create(data: CreateCertificateDto) {
    // Check if certificate already exists
    const existing = await this.prisma.certificates.findFirst({
      where: {
        student_id: data.student_id,
        course_id: data.course_id,
      },
    });

    if (existing) {
      throw new BadRequestException('Certificate already exists for this course');
    }

    // Check if student completed the course
    const enrollment = await this.prisma.course_enrollments.findFirst({
      where: {
        student_id: data.student_id,
        course_id: data.course_id,
        status: 'COMPLETED',
      },
    });

    if (!enrollment) {
      throw new BadRequestException('Student has not completed this course');
    }

    return this.prisma.certificates.create({
      data: {
        student_id: data.student_id,
        course_id: data.course_id,
        certificate_code: data.certificate_code,
        certificate_url: data.certificate_url,
        issued_at: data.issued_at ? new Date(data.issued_at) : new Date(),
      },
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
          },
        },
      },
    });
  }

  // Claim certificate (auto-generate code)
  async claim(data: ClaimCertificateDto) {
    // Check if certificate already exists
    const existing = await this.prisma.certificates.findFirst({
      where: {
        student_id: data.student_id,
        course_id: data.course_id,
      },
    });

    if (existing) {
      return existing; // Return existing certificate
    }

    // Check if student completed the course
    const enrollment = await this.prisma.course_enrollments.findFirst({
      where: {
        student_id: data.student_id,
        course_id: data.course_id,
        status: 'COMPLETED',
      },
    });

    if (!enrollment) {
      throw new BadRequestException('Student has not completed this course');
    }

    // Generate certificate code
    const timestamp = Date.now();
    const certificateCode = `CERT-${data.course_id}-${data.student_id}-${timestamp.toString(36).toUpperCase()}`;

    return this.prisma.certificates.create({
      data: {
        student_id: data.student_id,
        course_id: data.course_id,
        certificate_code: certificateCode,
        issued_at: new Date(),
      },
      include: {
        courses: true,
        users: {
          select: {
            id: true,
            full_name: true,
          },
        },
      },
    });
  }

  // Check if student has certificate for course
  async checkForCourse(studentId: number, courseId: number) {
    const certificate = await this.prisma.certificates.findFirst({
      where: {
        student_id: studentId,
        course_id: courseId,
      },
    });

    return !!certificate;
  }

  // Delete certificate
  async delete(id: number) {
    await this.getById(id); // Check if exists
    await this.prisma.certificates.delete({ where: { id } });
    return { message: 'Certificate deleted successfully' };
  }
}
