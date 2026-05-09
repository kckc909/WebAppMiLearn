import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { coupons } from '@prisma/client';
import { CreatecouponsDto, UpdatecouponsDto } from './coupons.dto.js';

@Injectable()
export class couponsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<coupons[]> {
    return this.prisma.coupons.findMany({
      orderBy: {
        id: 'desc'
      }
    });
  }

  async findById(id: number): Promise<coupons> {
    const coupons = await this.prisma.coupons.findUnique({
      where: { id }
    });

    if (!coupons) {
      throw new NotFoundException(`Không tìm thấy coupons với ID ${id}`);
    }

    return coupons;
  }

  async findByCode(code: string): Promise<coupons> {
    const coupons = await this.prisma.coupons.findUnique({
      where: { code }
    });

    if (!coupons) {
      throw new NotFoundException(`Không tìm thấy coupons với mã ${code}`);
    }

    return coupons;
  }

  async validatecoupons(code: string): Promise<{ valid: boolean; message: string; coupons?: coupons }> {
    const coupons = await this.prisma.coupons.findUnique({
      where: { code }
    });

    if (!coupons) {
      return { valid: false, message: 'Mã coupons không tồn tại' };
    }

    if (coupons.used_count >= coupons.max_uses) {
      return { valid: false, message: 'Mã coupons đã hết lượt sử dụng' };
    }

    if (coupons.expires_at && new Date() > coupons.expires_at) {
      return { valid: false, message: 'Mã coupons đã hết hạn' };
    }

    return { valid: true, message: 'Mã coupons hợp lệ', coupons };
  }

  async create(createcouponsDto: CreatecouponsDto): Promise<coupons> {
    const existingcoupons = await this.prisma.coupons.findUnique({
      where: { code: createcouponsDto.code }
    });

    if (existingcoupons) {
      throw new BadRequestException('Mã coupons đã tồn tại');
    }

    return this.prisma.coupons.create({
      data: createcouponsDto
    });
  }

  async update(id: number, updatecouponsDto: UpdatecouponsDto): Promise<coupons> {
    const coupons = await this.prisma.coupons.findUnique({ where: { id } });
    
    if (!coupons) {
      throw new NotFoundException('Không tìm thấy coupons');
    }

    return this.prisma.coupons.update({
      where: { id },
      data: updatecouponsDto
    });
  }

  async usecoupons(code: string): Promise<coupons> {
    const validation = await this.validatecoupons(code);
    
    if (!validation.valid) {
      throw new BadRequestException(validation.message);
    }

    return this.prisma.coupons.update({
      where: { code },
      data: {
        used_count: {
          increment: 1
        }
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const coupons = await this.prisma.coupons.findUnique({ where: { id } });
    
    if (!coupons) {
      throw new NotFoundException('Không tìm thấy coupons để xóa');
    }

    await this.prisma.coupons.delete({
      where: { id }
    });

    return { message: 'Xóa coupons thành công' };
  }
}
