import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../../prisma.service.js';
import { RegisterDto, LoginDto } from './auth.dto.js';
import { UsersService } from '../users/users.service.js';
import { MailService } from '../../shared/mail/mail.service.js';

@Injectable()
export class AuthService {
	constructor(
		private prisma: PrismaService,
		private jwtService: JwtService,
		private usersService: UsersService,
		private mailService: MailService,
	) { }

	// Đăng ký tài khoản
	async register(registerDto: RegisterDto) {
		// 1. Kiểm tra email đã đăng ký chưa
		const existingUser = await this.usersService.findByEmailForAuth(registerDto.email);
		if (existingUser) {
			throw new BadRequestException('Email này đã được sử dụng. Vui lòng đăng nhập.');
		}

		// 2. Hash mật khẩu & Tạo User
		const saltRounds = 10;
		const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

		const newUser = await this.prisma.users.create({
			data: {
				email: registerDto.email,
				password_hash: hashedPassword,
				full_name: registerDto.full_name,
				username: registerDto.username,
			},
		});

		// 3. (Optional) Thực hiện gửi email chào mừng 
		// Trong tương lai ta có thể tạo helper chuyên render HTML chào mừng
		// await this.mailService.sendMail(newUser.email, 'Chào mừng đến với hệ thống', '...HTML...');

		// 4. Trả về JWT Token
		return this.generateAuthResponse(newUser);
	}

	// Đăng nhập
	async login(loginDto: LoginDto) {
		// 1. Tìm user (hỗ trợ cả email và username)
		const identifier = loginDto.username; // Có thể là email hoặc username
		let user: any;

		// Kiểm tra xem identifier có phải email không
		const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);

		if (isEmail) {
			user = await this.usersService.findByEmailForAuth(identifier);
		} else {
			// Tìm theo username
			user = await this.prisma.users.findUnique({
				where: { username: identifier }
			});
		}

		if (!user) {
			console.log('Login failed - User not found:', { identifier, isEmail });
			throw new UnauthorizedException('Tài khoản hoặc mật khẩu không chính xác');
		}

		if (user.status === 0 || user.deleted_at) {
			throw new UnauthorizedException('Tài khoản này đã bị khóa hoặc xóa');
		}

		const isPasswordValid = await bcrypt.compare(loginDto.password, user.password_hash);

		if (!isPasswordValid) {
			console.log('Login failed - Invalid password for user:', user.email);
			throw new UnauthorizedException('Tài khoản hoặc mật khẩu không chính xác');
		}

		// 4. Cập nhật last_login
		await this.prisma.users.update({
			where: { id: user.id },
			data: { last_login_at: new Date() },
		});

		// 5. Trả về token
		return this.generateAuthResponse(user);
	}

	// Lấy danh sách accounts
	async getAccounts(role?: number, status?: number) {
		const where: any = {};

		if (role !== undefined) {
			// Map integer role to enum string
			const roleMap = {
				0: 'STUDENT',
				1: 'INSTRUCTOR',
				2: 'ADMIN',
				3: 'SUPER_ADMIN'
			};
			where.role = roleMap[role as keyof typeof roleMap];
		}

		if (status !== undefined) {
			where.status = status;
		}

		const accounts = await this.prisma.users.findMany({
			where,
			select: {
				id: true,
				username: true,
				email: true,
				full_name: true,
				avatar_url: true,
				role: true,
				status: true,
				created_at: true,
				last_login_at: true,
				email_verified: true,
			},
			orderBy: {
				created_at: 'desc',
			},
		});

		return {
			message: 'Thành công',
			data: accounts,
		};
	}

	// Quên mật khẩu
	async forgotPassword(username: string, email: string) {
		try {
			// Tìm user theo username và email
			const user = await this.prisma.users.findFirst({
				where: {
					username: username,
					// email: email,
				},
			});

			if (!user) {
				throw new Error('Không tìm thấy tài khoản với thông tin đã cung cấp');
			}

			const newPassword = this.generateRandomPassword();

			const hashedPassword = await this.hashPassword(newPassword);

			await this.prisma.users.update({
				where: { id: user.id },
				data: { password_hash: hashedPassword },
			});

			// Gửi email với mật khẩu mới
			const emailSubject = 'Mật khẩu mới của bạn - E-Learning Platform';
			const emailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #4f46e5; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">E-Learning Platform</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Mật khẩu mới của bạn</p>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
            <h2 style="color: #1f2937; margin-top: 0;">Xin chào ${user.full_name || user.username},</h2>
            
            <p style="color: #4b5563; line-height: 1.6;">
              Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. 
              Mật khẩu mới của bạn là:
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0; border: 2px solid #4f46e5;">
              <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">MẬT KHẨU MỚI:</p>
              <p style="margin: 0; font-size: 24px; font-weight: bold; color: #4f46e5; letter-spacing: 2px;">
                ${newPassword}
              </p>
            </div>
            
            <p style="color: #4b5563; line-height: 1.6;">
              Vui lòng đăng nhập với mật khẩu mới này và thay đổi nó trong phần cài đặt tài khoản để đảm bảo an toàn.
            </p>
            
            <div style="background: #fef3c7; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <p style="margin: 0; color: #92400e; font-size: 14px;">
                <strong>Lưu ý quan trọng:</strong> Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng liên hệ với bộ phận hỗ trợ ngay lập tức.
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="http://localhost:3000/auth" style="background: #4f46e5; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block;">
                Đăng nhập ngay
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 12px; text-align: center; margin-top: 30px;">
              Đây là email tự động, vui lòng không trả lời email này.
            </p>
          </div>
        </div>
      `;

			// Gửi email
			// const emailSent = await this.mailService.sendMail(user.email, emailSubject, emailContent);
			const emailSent = await this.mailService.sendMail(email, emailSubject, emailContent);

			if (!emailSent) {
				console.error('Failed to send password reset email to:', user.email);
			}

			return {
				success: true,
				message: 'Mật khẩu mới đã được tạo và gửi đến email của bạn.',
				newPassword: process.env.NODE_ENV === 'development' ? newPassword : undefined,
			};
		} catch (error: any) {
			throw new Error(error.message || 'Không thể đặt lại mật khẩu');
		}
	}

	// Kiểm tra email tồn tại
	async checkEmailExists(email: string) {
		try {
			const existingEmail = await this.prisma.users.findFirst({
				where: { email: email },
				select: { id: true, email: true }
			});

			const emailExists = !!existingEmail;

			if (emailExists) {
				return {
					success: true,
					data: {
						exists: true,
						message: 'Email đã được sử dụng'
					}
				};
			}

			return {
				success: true,
				data: {
					exists: false,
					message: 'Email có thể sử dụng'
				}
			};
		} catch (error: any) {
			throw new Error(error.message || 'Không thể kiểm tra email');
		}
	}

	// Kiểm tra username tồn tại
	async checkUsernameExists(username: string) {
		try {
			const existingUsername = await this.prisma.users.findFirst({
				where: { username: username },
				select: { id: true, username: true }
			});

			const usernameExists = !!existingUsername;

			if (usernameExists) {
				return {
					success: true,
					data: {
						exists: true,
						message: 'Tài khoản đã được sử dụng'
					}
				};
			}

			return {
				success: true,
				data: {
					exists: false,
					message: 'Tài khoản có thể sử dụng'
				}
			};
		} catch (error: any) {
			throw new Error(error.message || 'Không thể kiểm tra tài khoản');
		}
	}

	// Helper methods
	private generateRandomPassword(): string {
		const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
		let password = '';
		for (let i = 0; i < 6; i++) {
			password += chars.charAt(Math.floor(Math.random() * chars.length));
		}
		return password;
	}

	private async hashPassword(password: string): Promise<string> {
		const saltRounds = 10;
		return bcrypt.hash(password, saltRounds);
	}

	// Lấy account theo ID
	async getAccountById(id: number) {
		const user = await this.prisma.users.findUnique({
			where: { id },
			select: {
				id: true,
				username: true,
				email: true,
				full_name: true,
				avatar_url: true,
				role: true,
				status: true,
				created_at: true,
				last_login_at: true,
				email_verified: true,
				user_profiles: {
					select: {
						bio: true,
						phone: true,
						gender: true,
						country: true,
						language: true,
						address: true,
						city: true,
						date_of_birth: true,
						timezone: true,
					}
				}
			},
		});

		if (!user) {
			throw new Error('Không tìm thấy tài khoản');
		}

		// Flatten profile data into account object
		const { user_profiles, ...userData } = user;
		const flattenedAccount = {
			...userData,
			...(user_profiles || {}),
		};

		return {
			message: 'Thành công',
			data: flattenedAccount,
		};
	}

	// Cập nhật account
	async updateAccount(id: number, data: any) {
		const account = await this.prisma.users.findUnique({
			where: { id },
		});

		if (!account) {
			throw new Error('Không tìm thấy tài khoản');
		}

		// Separate user fields and profile fields
		const userFields: any = {};
		const profileFields: any = {};

		// User table fields
		if (data.full_name) userFields.full_name = data.full_name;
		if (data.email) userFields.email = data.email;
		if (data.username) userFields.username = data.username;
		if (data.role) userFields.role = data.role;
		if (data.status !== undefined) userFields.status = data.status;
		if (data.avatar_url) userFields.avatar_url = data.avatar_url;

		// Profile table fields
		if (data.bio !== undefined) profileFields.bio = data.bio;
		if (data.phone !== undefined) profileFields.phone = data.phone;
		if (data.gender !== undefined) profileFields.gender = data.gender;
		if (data.country !== undefined) profileFields.country = data.country;
		if (data.language !== undefined) profileFields.language = data.language;
		if (data.address !== undefined) profileFields.address = data.address;
		if (data.city !== undefined) profileFields.city = data.city;
		if (data.date_of_birth !== undefined) profileFields.date_of_birth = data.date_of_birth ? new Date(data.date_of_birth) : null;
		if (data.timezone !== undefined) profileFields.timezone = data.timezone;
		if (data.dateOfBirth !== undefined) profileFields.date_of_birth = data.dateOfBirth ? new Date(data.dateOfBirth) : null;
		if (data.jobTitle !== undefined) profileFields.bio = data.jobTitle; // Store job title in bio for now

		// Update user
		const updatedAccount = await this.prisma.users.update({
			where: { id },
			data: userFields,
			select: {
				id: true,
				username: true,
				email: true,
				full_name: true,
				avatar_url: true,
				role: true,
				status: true,
				created_at: true,
				last_login_at: true,
				email_verified: true,
				user_profiles: {
					select: {
						bio: true,
						phone: true,
						gender: true,
						country: true,
						language: true,
						address: true,
						city: true,
						date_of_birth: true,
						timezone: true,
					}
				}
			},
		});

		// Update or create profile if there are profile fields
		if (Object.keys(profileFields).length > 0) {
			await this.prisma.user_profiles.upsert({
				where: { user_id: id },
				create: {
					user_id: id,
					...profileFields,
				},
				update: profileFields,
			});

			// Fetch updated profile
			const profile = await this.prisma.user_profiles.findUnique({
				where: { user_id: id },
			});

			// Flatten profile data
			const { user_profiles: _, ...userData } = updatedAccount;
			return {
				message: 'Cập nhật tài khoản thành công',
				data: {
					...userData,
					...(profile || {}),
				},
			};
		}

		// Flatten profile data
		const { user_profiles, ...userData } = updatedAccount;
		return {
			message: 'Cập nhật tài khoản thành công',
			data: {
				...userData,
				...(user_profiles || {}),
			},
		};
	}

	// Đổi mật khẩu
	async changePassword(id: number, currentPassword: string, newPassword: string) {
		// 1. Tìm user
		const user = await this.prisma.users.findUnique({
			where: { id },
			select: {
				id: true,
				password_hash: true,
				status: true,
			},
		});

		if (!user) {
			throw new Error('Không tìm thấy tài khoản');
		}

		// 2. Kiểm tra trạng thái tài khoản
		if (user.status === 0) {
			throw new Error('Tài khoản đã bị khóa');
		}

		// 3. Kiểm tra mật khẩu hiện tại
		const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password_hash);
		if (!isCurrentPasswordValid) {
			throw new Error('Mật khẩu hiện tại không chính xác');
		}

		// 4. Hash mật khẩu mới
		const saltRounds = 10;
		const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

		// 5. Cập nhật mật khẩu
		await this.prisma.users.update({
			where: { id },
			data: {
				password_hash: hashedNewPassword,
			},
		});

		return {
			message: 'Đổi mật khẩu thành công',
		};
	}

	// Xóa account
	async deleteAccount(id: number) {
		const account = await this.prisma.users.findUnique({
			where: { id },
		});

		if (!account) {
			throw new Error('Không tìm thấy tài khoản');
		}

		await this.prisma.users.update({
			where: { id },
			data: {
				deleted_at: new Date(),
				status: 0, // Đặt trạng thái không hoạt động
			},
		});

		return {
			message: 'Xóa tài khoản thành công',
		};
	}

	// Tiện ích tạo cục dữ liệu trả về cho Client
	private generateAuthResponse(user: any) {
		const payload = { sub: user.id, email: user.email, role: user.role };

		return {
			message: 'Thành công',
			access_token: this.jwtService.sign(payload),
			user: {
				id: user.id,
				email: user.email,
				full_name: user.full_name,
				avatar_url: user.avatar_url,
				role: user.role,
			},
		};
	}
}
