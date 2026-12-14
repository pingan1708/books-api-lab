
import {Injectable,NotFoundException,BadRequestException} from '@nestjs/common';
import { equipments, Equipment } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {

  private equipments: Equipment[] = equipments;

  // กำหนด ID ถัดไปอัตโนมัติ
  private nextId: number =
    Math.max(0, ...this.equipments.map((item) => item.id)) + 1;

  validate(data: any) {

  
    if (data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.length < 1 ||
        data.name.length > 120
      ) {
        throw new BadRequestException('Invalid name');
      }
    }

  
    if (data.type !== undefined) {
      if (!['camera', 'laptop', 'sensor', 'projector'].includes(data.type)) {
        throw new BadRequestException('Invalid type');
      }
    }

  
    if (data.status !== undefined) {
      if (!['available', 'borrowed', 'repair'].includes(data.status)) {
        throw new BadRequestException('Invalid status');
      }
    }

  
    if (data.pricePerDay !== undefined) {
      if (
        !Number.isInteger(data.pricePerDay) ||
        data.pricePerDay < 0 ||
        data.pricePerDay > 5000
      ) {
        throw new BadRequestException('Invalid pricePerDay');
      }
    }

  
    if (data.year !== undefined) {
      if (
        !Number.isInteger(data.year) ||
        data.year < 2550 ||
        data.year > 2569
      ) {
        throw new BadRequestException('Invalid year');
      }
    }
  }

  // แสดงข้อมูลทั้งหมดและกรองข้อมูล
  findAll(type?: string, status?: string) {
    return this.equipments.filter((item) => {
      return (
        (!type || item.type === type) &&
        (!status || item.status === status)
      );
    });
  }

  // ค้นหาตาม ID
  findOne(id: number) {
    const equipment = this.equipments.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException('Equipment not found');
    }

    return equipment;
  }


  search(q: string) {
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(q.toLowerCase()),
    );
  }


  create(data: CreateEquipmentDto) {
    if (
      data.name === undefined ||
      data.type === undefined ||
      data.status === undefined ||
      data.pricePerDay === undefined ||
      data.year === undefined
    ) {
      throw new BadRequestException('All fields are required');
    }

    // ตรวจสอบข้อมูล
    this.validate(data);

    // สร้าง ID อัตโนมัติ
    const newEquipment: Equipment = {
      id: this.nextId++,
      ...data,
    };

    this.equipments.push(newEquipment);

    return newEquipment;
  }

  // แก้ไขอุปกรณ์
  update(id: number, data: UpdateEquipmentDto) {
    const equipment = this.findOne(id);

    // ไม่อนุญาตให้เปลี่ยน ID
    if (data.id !== undefined) {
      throw new BadRequestException('Cannot change id');
    }

    this.validate(data);

    Object.assign(equipment, data);

    return equipment;
  }

  // ลบอุปกรณ์
  remove(id: number) {
    const equipment = this.findOne(id);

    this.equipments = this.equipments.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Deleted successfully',
      equipment,
    };
  }
}
