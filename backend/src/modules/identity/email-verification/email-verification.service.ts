import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { MailService } from '../../shared/mail/mail.service.js';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class EmailVerificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
  ) {}

  // Gửi OTP
  async sendOtp(email: string) {
    // 1. Xóa tất cả OTP cũ của email này
    await this.prisma.email_verifications.deleteMany({
      where: { email },
    });

    // 2. Tạo OTP ngẫu nhiên 6 số
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3. Tính thời gian hết hạn (3 phút)
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 3);

    // 4. Lưu vào DB
    await this.prisma.email_verifications.create({
      data: {
        email,
        otp,
        expires_at: expiresAt,
      },
    });

    // 5. Gửi email chứa OTP
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #4F46E5; text-align: center;">Xác thực Email - MiLearn</h2>
        <p style="font-size: 16px; color: #374151;">Mã OTP của bạn là:</p>
        <div style="background: #F3F4F6; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #4F46E5;">${otp}</span>
        </div>
        <p style="color: #6B7280; font-size: 14px;">⏰ Mã này sẽ hết hạn sau <strong>3 phút</strong>.</p>
        <p style="color: #6B7280; font-size: 14px;">Nếu bạn không yêu cầu mã này, vui lòng bỏ qua email này.</p>
        <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 20px 0;">
        <p style="color: #9CA3AF; font-size: 12px; text-align: center;">© 2024 MiLearn. All rights reserved.</p>
      </div>
    `;

    await this.mailService.sendMail(email, 'Mã xác thực Email - MiLearn', htmlContent);

    // 6. Response (KHÔNG trả OTP)
    return {
      message: 'Mã OTP đã được gửi đến email của bạn',
      email,
    };
  }

  // Xác thực OTP
  async verifyOtp(email: string, otp: string) {
    // 1. Tìm OTP trong DB
    const record = await this.prisma.email_verifications.findFirst({
      where: {
        email,
        otp,
      },
    });

    // 2. Kiểm tra tồn tại
    if (!record) {
      throw new BadRequestException('Mã OTP không chính xác');
    }

    // 3. Kiểm tra hết hạn
    if (new Date() > record.expires_at) {
      // Xóa OTP hết hạn
      await this.prisma.email_verifications.delete({
        where: { id: record.id },
      });
      throw new BadRequestException('Mã OTP đã hết hạn. Vui lòng yêu cầu gửi lại');
    }

    // 4. OTP đúng → Xóa khỏi DB
    await this.prisma.email_verifications.delete({
      where: { id: record.id },
    });

    // 5. Response
    return {
      success: true,
      message: 'Xác thực email thành công',
      email,
    };
  }

  // Cleanup tự động - Chạy mỗi 1 tiếng
  @Cron(CronExpression.EVERY_HOUR)
  async cleanupExpiredOtp() {
    const deleted = await this.prisma.email_verifications.deleteMany({
      where: {
        expires_at: {
          lt: new Date(),
        },
      },
    });

    if (deleted.count > 0) {
      console.log(`[EmailVerification] Đã xóa ${deleted.count} OTP hết hạn`);
    }
  }
}
