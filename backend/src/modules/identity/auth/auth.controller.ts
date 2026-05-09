import { Controller, Post, Get, Body, Query, Param, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto, LoginDto } from './auth.dto.js';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Đăng ký account
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // Tạo account (cho Admin)
  @Post('accounts')
  async createAccount(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // Đăng nhập
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  // Lấy danh sách accounts
  @Get('accounts')
  async getAccounts(@Query('role') role?: number, @Query('status') status?: number) {
    return this.authService.getAccounts(role, status);
  }

  // Quên mật khẩu
  @Post('forgot-password')
  async forgotPassword(@Body() body: { username: string; email: string }) {
    return this.authService.forgotPassword(body.username, body.email);
  }

  // Kiểm tra email tồn tại
  @Post('check-email')
  async checkEmailExists(@Body() body: { email: string }) {
    return this.authService.checkEmailExists(body.email);
  }

  // Kiểm tra username tồn tại
  @Post('check-username')
  async checkUsernameExists(@Body() body: { username: string }) {
    return this.authService.checkUsernameExists(body.username);
  }

  // Lấy account theo ID
  @Get('accounts/:id')
  async getAccountById(@Param('id', ParseIntPipe) id: number) {
    return this.authService.getAccountById(id);
  }

  // Cập nhật account
  @Put('accounts/:id')
  async updateAccount(@Param('id', ParseIntPipe) id: number, @Body() data: any) {
    return this.authService.updateAccount(id, data);
  }

  // Đổi mật khẩu
  @Put('accounts/:id/change-password')
  async changePassword(@Param('id', ParseIntPipe) id: number, @Body() body: { current_password: string; new_password: string }) {
    return this.authService.changePassword(id, body.current_password, body.new_password);
  }

  // Xóa account
  @Delete('accounts/:id')
  async deleteAccount(@Param('id', ParseIntPipe) id: number) {
    return this.authService.deleteAccount(id);
  }
}
