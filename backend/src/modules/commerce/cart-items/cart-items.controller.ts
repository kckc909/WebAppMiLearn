import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { cart_itemsService } from './cart-items.service.js';
import { CreatecartsItemDto } from './cart-items.dto.js';

@Controller('api/carts-items')
export class cart_itemsController {
  constructor(private readonly carts_itemssService: cart_itemsService) { }

  @Post()
  create(@Body() data: CreatecartsItemDto) {
    return this.carts_itemssService.create(data);
  }

  @Get()
  findAll() {
    return this.carts_itemssService.findAll();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.carts_itemssService.findById(id);
  }

  @Get('carts/:cartsId')
  findBycartsId(@Param('cartsId', ParseIntPipe) cartsId: number) {
    return this.carts_itemssService.findBycartsId(cartsId);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.carts_itemssService.delete(id);
  }
}
