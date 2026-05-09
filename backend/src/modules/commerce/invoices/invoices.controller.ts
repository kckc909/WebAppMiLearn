import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { invoicesService } from './invoices.service.js';
import { CreateinvoicesDto, UpdateinvoicesDto } from './invoices.dto.js';

@Controller('api/invoicess')
export class invoicesController {
  constructor(private readonly invoicessService: invoicesService) { }

  @Get()
  async getAllinvoicess() {
    return this.invoicessService.findAll();
  }

  @Get('user/:userId')
  async getinvoicessByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.invoicessService.findByUserId(userId);
  }

  @Get(':id')
  async getinvoicesById(@Param('id', ParseIntPipe) id: number) {
    return this.invoicessService.findById(id);
  }

  @Post()
  async createinvoices(@Body() createinvoicesDto: CreateinvoicesDto) {
    return this.invoicessService.create(createinvoicesDto);
  }

  @Put(':id')
  async updateinvoices(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateinvoicesDto: UpdateinvoicesDto,
  ) {
    return this.invoicessService.update(id, updateinvoicesDto);
  }

  @Delete(':id')
  async deleteinvoices(@Param('id', ParseIntPipe) id: number) {
    return this.invoicessService.delete(id);
  }
}
