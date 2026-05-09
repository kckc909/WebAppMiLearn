import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto, UpdateUserDto, CreateUserProfileDto, UpdateUserProfileDto } from './users.dto.js';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Lấy toàn bộ danh sách User
  @Get()
  async getAllUsers() {
    return this.usersService.findAll();
  }

  // Lấy chi tiết User
  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findById(id);
  }

  // Khởi tạo User mới
  @Post()
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // Chỉnh sửa thông tin User
  @Put(':id')
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // Xóa mềm User
  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.softDelete(id);
  }

  // UserProfile endpoints
  @Get(':userId/profile')
  async getUserProfile(@Param('userId', ParseIntPipe) userId: number) {
    return this.usersService.findProfileByUserId(userId);
  }

  @Post(':userId/profile')
  async createUserProfile(@Param('userId', ParseIntPipe) userId: number, @Body() data: CreateUserProfileDto) {
    return this.usersService.createProfile(userId, data);
  }

  @Put(':userId/profile')
  async updateUserProfile(@Param('userId', ParseIntPipe) userId: number, @Body() data: UpdateUserProfileDto) {
    return this.usersService.updateProfile(userId, data);
  }
}
