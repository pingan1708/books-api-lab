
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
} from '@nestjs/common';

import { MenusService } from './menus.service.js';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  type CreateMenuDto,
  type UpdateMenuDto,
  type QueryMenusDto,
} from './shemas/menus.shema.js';

@Controller('v1/menus')
export class MenusController {

  constructor(
    private readonly menusService: MenusService,
  ) {}

  // GET /v1/menus
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    return this.menusService.findAll(query);
  }

  // GET /v1/menus/search?q=ข้าวผัด
  @Get('search')
  search(@Query('q') q: string) {
    return this.menusService.search(q);
  }

  // GET /v1/menus/1
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.menusService.findOne(id);
  }

  // POST /v1/menus
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    data: CreateMenuDto,
  ) {
    return this.menusService.create(data);
  }

  // PATCH /v1/menus/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    data: UpdateMenuDto,
  ) {
    return this.menusService.update(id, data);
  }

  // DELETE /v1/menus/1
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.menusService.remove(id);
  }
}
