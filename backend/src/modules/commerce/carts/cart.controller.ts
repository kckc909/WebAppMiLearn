import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { CartService } from './cart.service.js';
import { AddToCartDto } from './cart.dto.js';

@Controller('api/cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get('user/:userId')
  async getCartByUserId(@Param('userId', ParseIntPipe) userId: number) {
    return this.cartService.getCartByUserId(userId);
  }

  @Post()
  async addToCart(@Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(addToCartDto);
  }

  @Delete('user/:userId/item/:cartItemId')
  async removeFromCart(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('cartItemId', ParseIntPipe) cartItemId: number,
  ) {
    return this.cartService.removeFromCart(userId, cartItemId);
  }

  @Delete('user/:userId/clear')
  async clearCart(@Param('userId', ParseIntPipe) userId: number) {
    return this.cartService.clearCart(userId);
  }
}
