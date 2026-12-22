
import { z } from 'zod';

// ตรวจสอบวันที่ YYYY-MM-DD และวันที่มีอยู่จริง
const DateSchema = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
  .refine((date) => {
    const [year, month, day] = date.split('-').map(Number);
    const checkDate = new Date(year, month - 1, day);

    return (
      checkDate.getFullYear() === year &&
      checkDate.getMonth() === month - 1 &&
      checkDate.getDate() === day
    );
  }, {
    message: 'Invalid calendar date',
  });

// Schema พื้นฐาน
const BookingBaseSchema = z.object({
  id: z.number()
    .int()
    .min(1),

  room: z.enum(['R301', 'R302', 'R401', 'R402']),

  bookedBy: z.string()
    .trim()
    .min(1)
    .max(80),

  date: DateSchema,

  startHour: z.number()
    .int()
    .min(8)
    .max(18),

  hours: z.number()
    .int()
    .min(1)
    .max(4),
});

// Schema สำหรับเพิ่มการจอง
export const CreateBookingSchema = BookingBaseSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'Booking end time must not exceed 20:00',
    path: ['hours'],
  },
);

// Schema สำหรับแก้ไขการจอง
export const UpdateBookingSchema = BookingBaseSchema
  .omit({ id: true })
  .partial()
  .refine(
    (data) => {
      if (data.startHour !== undefined && data.hours !== undefined) {
        return data.startHour + data.hours <= 20;
      }
      return true;
    },
    {
      message: 'Booking end time must not exceed 20:00',
      path: ['hours'],
    },
  );

// Schema สำหรับ Query
export const QueryBookingsSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']).optional(),

  date: DateSchema.optional(),

  page: z.coerce.number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce.number()
    .int()
    .min(1)
    .default(10),
});

// สร้าง Type จาก Schema
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;

export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;

export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
