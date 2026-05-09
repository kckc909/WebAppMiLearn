import { Controller, Get, Post, Put, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto.js';

@Controller('api/categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  // Lấy toàn bộ danh sách danh mục
  @Get()
  async getAllCategories(
    @Query('is_active') is_active?: string,
    @Query('parent_id') parent_id?: string,
  ) {
    const filters: any = {};
    
    if (is_active !== undefined) {
      filters.is_active = is_active === 'true';
    }
    
    if (parent_id !== undefined) {
      filters.parent_id = parseInt(parent_id);
    }

    return this.categoriesService.findAll(filters);
  }

  // Lấy danh mục gốc (không có parent)
  @Get('root')
  async getRootCategories() {
    return this.categoriesService.findRootCategories();
  }

  // Lấy chi tiết danh mục theo ID
  @Get(':id')
  async getCategoryById(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.findById(id);
  }

  // Lấy danh mục theo slug
  @Get('slug/:slug')
  async getCategoryBySlug(@Param('slug') slug: string) {
    return this.categoriesService.findBySlug(slug);
  }

  // Tạo danh mục mới
  @Post()
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }

  // Cập nhật danh mục
  @Put(':id')
  async updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, updateCategoryDto);
  }

  // Xóa danh mục
  @Delete(':id')
  async deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.delete(id);
  }

  // Lấy courses theo danh mục
  @Get(':categoryId/courses')
  async getCoursesByCategory(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.categoriesService.getCoursesByCategory(categoryId);
  }
}
