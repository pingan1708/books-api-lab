import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';

import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  CreateEquipmentSchema,
  UpdateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
} from './shemas/equipments.schema.js';

@Controller({ path: 'v1/equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}
// เป็นการรับข้อมูลจาก Query และใช้ ZodValidationPipe ตรวจสอบเงื่อนไขจาก QueryEquipmentsSchema
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(query.type, query.status);
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
@HttpCode(200)
remove(@Param('id', ParseIntPipe) id: number) {
  return this.equipmentsService.remove(id);
}
}