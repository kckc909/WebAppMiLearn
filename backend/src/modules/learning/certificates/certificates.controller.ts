import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { CertificatesService } from './certificates.service.js';
import { CreateCertificateDto, ClaimCertificateDto } from './certificates.dto.js';

@Controller('api/certificates')
export class CertificatesController {
  constructor(private readonly certificatesService: CertificatesService) {}

  @Get('student/:studentId')
  async getByStudent(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.certificatesService.getByStudent(studentId);
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.certificatesService.getById(id);
  }

  @Post()
  async create(@Body() data: CreateCertificateDto) {
    return this.certificatesService.create(data);
  }

  @Post('claim')
  async claim(@Body() data: ClaimCertificateDto) {
    return this.certificatesService.claim(data);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.certificatesService.delete(id);
  }
}
