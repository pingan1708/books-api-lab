
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { menus, Menu } from './menus.data.js';

import {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
} from './shemas/menus.shema.js';

@Injectable()
export class MenusService {

  private menus: Menu[] = [...menus];

  // แสดงรายการอาหาร กรองข้อมูล และแบ่งหน้า
  findAll(query: QueryMenusDto) {

    const { category, maxPrice, page, limit } = query;

    // กรองข้อมูล
    const filtered = this.menus.filter((item) => {
      return (
        (category === undefined || item.category === category) &&
        (maxPrice === undefined || item.price <= maxPrice)
      );
    });

    // คำนวณตำแหน่งข้อมูล
    const start = (page - 1) * limit;

    // แบ่งหน้าข้อมูล
    const result = filtered.slice(start, start + limit);

    return {
      data: result,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit),
    };
  }

  // ค้นหารายการอาหารตาม ID
  findOne(id: number) {

    const menu = this.menus.find((item) => item.id === id);

    if (!menu) {
      throw new NotFoundException('Menu not found');
    }

    return menu;
  }

  // ค้นหาจากชื่ออาหารและชื่อร้าน
  search(q: string) {

    if (!q || q.trim() === '') {
      throw new BadRequestException('Query q is required');
    }

    const keyword = q.trim().toLowerCase();

    return this.menus.filter((item) =>
      item.name.toLowerCase().includes(keyword) ||
      item.shop.toLowerCase().includes(keyword),
    );
  }

  // เพิ่มรายการอาหาร
  create(data: CreateMenuDto) {
    const newMenu: Menu = {
      ...data,
      id: this.menus.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1,
    };

    this.menus.push(newMenu);

    return newMenu;
  }

  // แก้ไขรายการอาหาร
  update(id: number, data: UpdateMenuDto) {

    const menu = this.findOne(id);

    // ไม่อนุญาตให้แก้ไข ID
    if ('id' in data) {
      throw new BadRequestException('Cannot change id');
    }

    // รวมข้อมูลเดิมกับข้อมูลใหม่เพื่อตรวจสอบเงื่อนไขข้ามฟิลด์
    const updated = { ...menu, ...data };

    if (
      (updated.category === 'drink' || updated.category === 'dessert') &&
      updated.spicyLevel !== 0
    ) {
      throw new BadRequestException(
        'Drink and dessert must have spicyLevel 0',
      );
    }

    Object.assign(menu, data);

    return menu;
  }

  // ลบรายการอาหาร
  remove(id: number) {

    const menu = this.findOne(id);

    this.menus = this.menus.filter(
      (item) => item.id !== id,
    );

    return {
      message: 'Deleted successfully',
      menu,
    };
  }
}
