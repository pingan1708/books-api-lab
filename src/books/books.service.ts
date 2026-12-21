
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma, type Book } from '../generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

import type {
  CreateBookDto,
  QueryBooksDto,
  UpdateBookDto,
} from './schemas/book.shema.js';

@Injectable()
export class BooksService {

  constructor(private readonly prisma: PrismaService) {}

  // แสดงหนังสือทั้งหมด พร้อมแบ่งหน้าและกรองหมวดหมู่
  async findAll({ category, page, limit }: QueryBooksDto) {
    const where = category ? { category } : {};

    return this.prisma.$transaction(async (tx) => {
      const total = await tx.book.count({ where });

      const totalPages = Math.ceil(total / limit);

      const data = page > totalPages ? [] : await tx.book.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'asc' },
      });

      return {
        data: data.map((book: Book) => this.toResponse(book)),
        meta: { page, limit, total, totalPages },
      };
    });
  }

  // ค้นหาหนังสือจากชื่อหรือผู้แต่ง
  async search(keyword: string) {
    const needle = keyword.toLowerCase();

    const rows = await this.prisma.$queryRaw<Book[]>`
      SELECT id, title, author, category, price, year, isbn, stock, createdAt
      FROM books
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(title, ' ', author)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;

    return rows.map((book: Book) => this.toResponse(book));
  }

  // ค้นหาหนังสือจาก ID
  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }

    return this.toResponse(book);
  }

  // เพิ่มหนังสือ
  async create(data: CreateBookDto) {
    try {
      const book = await this.prisma.book.create({ data });

      return this.toResponse(book);
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  // แก้ไขข้อมูลหนังสือ
  async update(id: number, data: UpdateBookDto) {
    try {
      const book = await this.prisma.book.update({
        where: { id },
        data,
      });

      return this.toResponse(book);
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  // ลบหนังสือ
  async remove(id: number): Promise<void> {
    try {
      await this.prisma.book.delete({
        where: { id },
      });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  // แปลงราคา Decimal เป็น Number ก่อนส่งกลับ
  private toResponse(book: Book) {
    return {
      ...book,
      price: book.price.toNumber(),
    };
  }

  // จัดการ Error จาก Prisma
  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
      return error;
    }

    const prismaError = error as Prisma.PrismaClientKnownRequestError;

    // ไม่พบข้อมูล
    if (prismaError.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }

    // ข้อมูลซ้ำ เช่น ISBN
    if (prismaError.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [
          {
            field: 'isbn',
            message: 'ISBN นี้ถูกใช้ไปแล้ว',
          },
        ],
      });
    }

    // ข้อมูลยาวเกินขนาดฐานข้อมูล
    if (prismaError.code === 'P2000') {
      const details = prismaError.meta?.driverAdapterError as {
        cause?: { column?: string };
      } | undefined;

      const column = details?.cause?.column ?? prismaError.meta?.column_name;

      return new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: typeof column === 'string' ? column : 'body',
            message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
          },
        ],
      });
    }

    return error;
  }
}
