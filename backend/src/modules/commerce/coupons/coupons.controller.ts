import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, Patch } from '@nestjs/common';
import { couponsService } from './coupons.service.js';
import { CreatecouponsDto, UpdatecouponsDto } from './coupons.dto.js';

@Controller('api/couponss')
export class couponsController {
  constructor(private readonly couponssService: couponsService) { }

  @Get()
  async getAllcouponss() {
    return this.couponssService.findAll();
  }

  @Get(':id')
  async getcouponsById(@Param('id', ParseIntPipe) id: number) {
    return this.couponssService.findById(id);
  }

  @Get('code/:code')
  async getcouponsByCode(@Param('code') code: string) {
    return this.couponssService.findByCode(code);
  }

  @Post('validate')
  async validatecoupons(@Body('code') code: string) {
    return this.couponssService.validatecoupons(code);
  }

  @Post()
  async createcoupons(@Body() createcouponsDto: CreatecouponsDto) {
    return this.couponssService.create(createcouponsDto);
  }

  @Put(':id')
  async updatecoupons(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatecouponsDto: UpdatecouponsDto,
  ) {
    return this.couponssService.update(id, updatecouponsDto);
  }

  @Patch('use/:code')
  async usecoupons(@Param('code') code: string) {
    return this.couponssService.usecoupons(code);
  }

  @Delete(':id')
  async deletecoupons(@Param('id', ParseIntPipe) id: number) {
    return this.couponssService.delete(id);
  }
}
