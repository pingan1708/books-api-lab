
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';

import { BookingsService } from './bookings.service.js';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  CreateBookingSchema,
  UpdateBookingSchema,
  QueryBookingsSchema,
  type CreateBookingDto,
  type UpdateBookingDto,
  type QueryBookingsDto,
} from './shemas/booking.shema.js';

@Controller('v1/bookings')
export class BookingsController {

  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  // GET /v1/bookings
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema))
    query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(query as unknown as string);
  }

  // GET /v1/bookings/search?q=Somchai
  @Get('search')
  search(@Query('q') q: string) {

    if (!q || q.trim() === '') {
      throw new BadRequestException('Query q is required');
    }

    return this.bookingsService.search(q.trim());
  }

  // GET /v1/bookings/1
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.bookingsService.findOne(id);
  }

  // POST /v1/bookings
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema))
    data: CreateBookingDto,
  ) {
    return this.bookingsService.create(data);
  }

  // PATCH /v1/bookings/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema))
    data: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, data);
  }

  // DELETE /v1/bookings/1
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.bookingsService.remove(id);
  }
}
