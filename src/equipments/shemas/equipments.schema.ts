import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);


export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

export const CreateEquipmentSchema = z.object({
  name: z.string().trim().min(1).max(120),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

// - .partial() ทำให้ทุกฟิลด์เป็น optional สามารถส่งมาแก้ไขแค่บางฟิลด์ได้
// - .strict() ไม่อนุญาตให้ส่งฟิลด์ที่ไม่ได้กำหนดไว้
// - .refine() ใช้กำหนดเงื่อนไขเพิ่มเติม
export const UpdateEquipmentSchema = CreateEquipmentSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไข',
  });

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
});


export const SearchEquipmentsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q'),
});


export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;