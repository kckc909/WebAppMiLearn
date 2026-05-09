import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { invoice_detailsService } from './invoice-details.service.js';
import { CreateinvoicesDetailDto, UpdateinvoicesDetailDto } from './invoice-details.dto.js';

@Controller('api/invoices-details')
export class invoice_detailsController {
  constructor(private readonly invoices_detailssService: invoice_detailsService) {}

  @Post()
  create(@Body() data: CreateinvoicesDetailDto) {
    return this.invoices_detailssService.create(data);
  }

  @Get()
  findAll() {
    return this.invoices_detailssService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.invoices_detailssService.findById(id);
  }

  @Get('invoices/:invoicesId')
  findByinvoicesId(@Param('invoicesId', ParseIntPipe) invoicesId: number) {
    return this.invoices_detailssService.findByinvoicesId(invoicesId);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateinvoicesDetailDto) {
    return this.invoices_detailssService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.invoices_detailssService.delete(id);
  }
}
