import {Injectable,NotFoundException,BadRequestException,ConflictException} from '@nestjs/common';
import type {CreateEquipmentDto,UpdateEquipmentDto} from './shemas/equipments.schema.js';
import { Prisma } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) { }
  
  //สร้าง Getter สำหรับเรียกใช้งาน Model Equipment ของ Prisma
  private get equipment() {
    return (this.prisma as unknown as { equipment: any }).equipment;
  }

  async findAll() {
    const equipments = await this.equipment.findMany({
      orderBy: { id: 'asc' },
    });

    return {
      data: equipments.map((item: any) => ({
        ...item,
        pricePerDay: Number(item.pricePerDay),
      })),
    };
  }

  async search(keyword: string) {
    const equipments = await this.equipment.findMany({
      where: {
        name: {
          contains: keyword,
        },
      },
    });

    return equipments.map((item: any) => ({
      ...item,
      pricePerDay: Number(item.pricePerDay),
    }));
  }

  async findOne(id: number) {
    const equipment = await this.equipment.findUnique({
      where: { id },
    });

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return {
      ...equipment,
      pricePerDay: Number(equipment.pricePerDay),
    };
  }

  async create(input: CreateEquipmentDto) {
    try {
      const equipment = await this.equipment.create({
        data: {
          name: input.name,
          assetCode: input.assetCode,
          category: input.category,
          pricePerDay: input.pricePerDay,
          stock: input.stock,
        },
      });

      return {
        ...equipment,
        pricePerDay: Number(equipment.pricePerDay),
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({
          statusCode: 409,
          message: 'ข้อมูลซ้ำกับที่มีอยู่แล้ว',
          errors: [
            {
              field: 'assetCode',
              message: 'รหัสอุปกรณ์นี้ถูกใช้ไปแล้ว',
            },
          ],
        });
      }

      throw error;
    }
  }


  async update(id: number, changes: UpdateEquipmentDto) {
    await this.findOne(id);

    try {
      const equipment = await this.equipment.update({
        where: { id },
        data: changes,
      });

      return {
        ...equipment,
        pricePerDay: Number(equipment.pricePerDay),
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({
          statusCode: 409,
          message: 'ข้อมูลซ้ำกับที่มีอยู่แล้ว',
          errors: [
            {
              field: 'assetCode',
              message: 'รหัสอุปกรณ์นี้ถูกใช้ไปแล้ว',
            },
          ],
        });
      }

      throw error;
    }
  }


  async borrow(id: number) {
    const equipment = await this.equipment.findUnique({
      where: { id },
    });

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    if (equipment.stock <= 0) {
      throw new BadRequestException('ไม่สามารถยืมได้ เนื่องจากอุปกรณ์มี stock เป็น 0');
    }

//     // ลด stock แบบ Atomic เพื่อป้องกันการยืมเกินจำนวน
//     - stock: { gt: 0 } ตรวจสอบว่า stock มากกว่า 0
// - decrement: 1 ลดจำนวน stock ลง 1
    const result = await this.equipment.updateMany({
      where: {
        id,
        stock: { gt: 0 },
      },
      data: {
        stock: { decrement: 1 },
      },
    });

    if (result.count === 0) {
      throw new BadRequestException('ไม่สามารถยืมได้ เนื่องจากอุปกรณ์มี stock เป็น 0');
    }

    return this.findOne(id);
  }


  async remove(id: number) {
    const equipment = await this.findOne(id);

    await this.equipment.delete({
      where: { id },
    });

    return {
      message: 'Deleted successfully',
      equipment,
    };
  }
}
