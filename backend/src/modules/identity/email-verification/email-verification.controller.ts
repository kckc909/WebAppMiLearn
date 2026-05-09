import { Controller, Post, Body } from '@nestjs/common';
import { EmailVerificationService } from './email-verification.service.js';
import { SendOtpDto, VerifyOtpDto } from './email-verification.dto.js';

@Controller('api/email')
export class EmailVerificationController {
  constructor(private readonly emailVerificationService: EmailVerificationService) {}

  // Gửi OTP
  @Post('vertify')
  async sendOtp(@Body() dto: SendOtpDto) {
    return this.emailVerificationService.sendOtp(dto.email);
  }

  // Xác thực OTP
  @Post('verify')
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.emailVerificationService.verifyOtp(dto.email, dto.otp);
  }
}
