import { Controller, Get, Post, Put, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { VerificationsService } from './verifications.service.js';
import { CreateVerificationDto, UpdateVerificationDto } from './verifications.dto.js';
import { instructor_verifications_status } from '@prisma/client';

@Controller('api/verifications')
export class VerificationsController {
  constructor(private readonly verificationsService: VerificationsService) {}

  @Get()
  async getAllVerifications(@Query('status') status?: string) {
    if (status) {
      // Convert string to enum
      const statusEnum = status.toUpperCase() as instructor_verifications_status;
      return this.verificationsService.findByStatus(statusEnum);
    }
    return this.verificationsService.findAll();
  }

  @Get(':id')
  async getVerificationById(@Param('id', ParseIntPipe) id: number) {
    return this.verificationsService.findById(id);
  }

  @Post()
  async createVerification(@Body() createDto: CreateVerificationDto) {
    return this.verificationsService.create(createDto);
  }

  @Put(':id')
  async updateVerification(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateVerificationDto,
  ) {
    return this.verificationsService.update(id, updateDto);
  }

  @Delete(':id')
  async deleteVerification(@Param('id', ParseIntPipe) id: number) {
    return this.verificationsService.delete(id);
  }
}
