
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BooksService } from './books.service.js';

import {
  CreateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  UpdateBookSchema,
  type CreateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
  type UpdateBookDto,
} from './schemas/book.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {

  constructor(private readonly booksService: BooksService) {}

  // GET /v1/books
  // แสดงหนังสือทั้งหมดและแบ่งหน้า
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBooksSchema))
    query: QueryBooksDto,
  ) {
    return this.booksService.findAll(query);
  }

  // GET /v1/books/search?q=keyword
  // ค้นหาหนังสือ
  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchBooksSchema))
    { q }: SearchBooksDto,
  ) {
    return {
      data: await this.booksService.search(q),
    };
  }

  // GET /v1/books/:id
  // ค้นหาหนังสือด้วย ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  // POST /v1/books
  // เพิ่มหนังสือ
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookSchema))
    dto: CreateBookDto,
  ) {
    return this.booksService.create(dto);
  }

  // PATCH /v1/books/:id
  // แก้ไขหนังสือ
  @Patch(':id')
  update(
    @Param('id') id: string,

    @Body(new ZodValidationPipe(UpdateBookSchema))
    dto: UpdateBookDto,
  ) {
    return this.booksService.update(id, dto);
  }

  // DELETE /v1/books/:id
  // ลบหนังสือ
  @Delete(':id')
  @HttpCode(204)
  async remove(
    @Param('id') id: string,
  ): Promise<void> {
    await this.booksService.remove(id);
  }
}
