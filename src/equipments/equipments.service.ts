import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];

  private nextId = Math.max(0, ...this.items.map((item) => item.id)) + 1;


  findAll(type: string | undefined, status: string | undefined) {
    const filtered = this.items.filter(
      (item) =>
        (!type || item.type === type) &&
        (!status || item.status === status),
    );

    return filtered;
  }

  // ค้นหาอุปกรณ์จากชื่อ โดยไม่สนตัวพิมพ์เล็กหรือใหญ่
  search(keyword: string) {
    const k = keyword.toLowerCase();

    return this.items.filter((item) =>
      item.name.toLowerCase().includes(k),
    );
  }

  // ค้นหาอุปกรณ์จาก ID
  findOne(id: number): Equipment {
    const equipment = this.items.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return equipment;
  }

  // เพิ่มอุปกรณ์ใหม่
  create(input: Omit<Equipment, 'id'>): Equipment {
    const equipment: Equipment = {
      id: this.nextId++,
      ...input,
    };

    this.items.push(equipment);

    return equipment;
  }

  // แก้ไขข้อมูลอุปกรณ์
  update(
    id: number,
    changes: Partial<Omit<Equipment, 'id'>>,
  ): Equipment {
    const equipment = this.findOne(id);

    Object.assign(equipment, changes);

    return equipment;
  }

  /// ลบอุปกรณ์
remove(id: number) {
  const equipment = this.findOne(id);

  this.items.splice(this.items.indexOf(equipment), 1);

  return {
    message: 'Deleted successfully',
    equipment,
  };
}
}