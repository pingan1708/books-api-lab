
import { z } from 'zod';

// Schema พื้นฐานสำหรับเมนูอาหาร
const MenuBaseSchema = z.object({
  name: z.string()
    .trim()
    .min(1)
    .max(120),

  shop: z.string()
    .trim()
    .min(1)
    .max(60),

  category: z.enum(['rice', 'noodle', 'drink', 'dessert']),

  price: z.number()
    .int()
    .min(10)
    .max(500),

  spicyLevel: z.number()
    .int()
    .min(0)
    .max(5),
});

// Schema สำหรับเพิ่มเมนูอาหาร
export const CreateMenuSchema = MenuBaseSchema.refine(
  (data) => {
    if (data.category === 'drink' || data.category === 'dessert') {
      return data.spicyLevel === 0;
    }
    return true;
  },
  {
    message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0',
    path: ['spicyLevel'],
  },
);

// Schema สำหรับแก้ไขเมนูอาหาร
export const UpdateMenuSchema = MenuBaseSchema.partial().refine(
  (data) => {
    if (
      (data.category === 'drink' || data.category === 'dessert') &&
      data.spicyLevel !== undefined
    ) {
      return data.spicyLevel === 0;
    }
    return true;
  },
  {
    message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0',
    path: ['spicyLevel'],
  },
);

// Schema สำหรับ ID
export const MenuIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// Schema สำหรับ Query
export const QueryMenusSchema = z.object({
  category: z.enum(['rice', 'noodle', 'drink', 'dessert']).optional(),

  maxPrice: z.coerce.number()
    .int()
    .min(0)
    .optional(),

  page: z.coerce.number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce.number()
    .int()
    .min(1)
    .default(10),
});

// Type
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
