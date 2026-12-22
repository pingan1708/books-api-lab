
import { z } from 'zod';

export const CreateEquipmentSchema = z.object({
  name: z.string()
    .trim()
    .min(1)
    .max(120),

  assetCode: z.string()
    .trim()
    .min(1)
    .max(20),

  category: z.string()
    .trim()
    .min(1)
    .max(30),

  pricePerDay: z.number()
    .multipleOf(0.01)
    .min(0),

  stock: z.number()
    .int()
    .min(0),
}).strict();

export const UpdateEquipmentSchema = CreateEquipmentSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไข',
  });

export const SearchEquipmentsSchema = z.object({
  q: z.string()
    .trim()
    .min(1, 'ต้องระบุคำค้น q'),
});

export const EquipmentIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
