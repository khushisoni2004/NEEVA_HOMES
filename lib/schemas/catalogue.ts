import { z } from "zod";

export const ProductSchema = z.object({
  id: z.string(), slug: z.string(), name: z.string(), category: z.string(), subcategory: z.string(),
  description: z.string(), material: z.array(z.string()), color: z.array(z.string()), style: z.array(z.string()),
  size: z.array(z.string()), room: z.array(z.string()), image: z.string().url(), alternateImage: z.string().url().optional(),
  alt: z.string(), dimensions: z.object({ width: z.string(), depth: z.string(), height: z.string() }).optional(),
  care: z.string().optional(), modelUrl: z.string().optional(), demo: z.literal(true),
});
export const CategorySchema = z.object({ slug: z.string(), name: z.string(), description: z.string(), image: z.union([z.string().url(),z.string().startsWith("/")]), confirmed: z.boolean(), visible: z.boolean(), order: z.number(), subcategories: z.array(z.string()).optional() });
export const MaterialSchema = z.object({ name: z.string(), description: z.string(), image: z.string().url() });
export const ProductListSchema = z.array(ProductSchema);
export const CategoryListSchema = z.array(CategorySchema);
export const MaterialListSchema = z.array(MaterialSchema);
export type Product = z.infer<typeof ProductSchema>;
export type Category = z.infer<typeof CategorySchema>;
