import { categories, materials, products } from "@/lib/data/seed";
import { CategoryListSchema, MaterialListSchema, ProductListSchema, type Product } from "@/lib/schemas/catalogue";

const source = process.env.DATA_SOURCE ?? "json";
async function external<T>(path: string): Promise<T> {
  const base = process.env.REST_API_BASE_URL;
  if (!base) throw new Error("REST_API_BASE_URL is required when DATA_SOURCE=rest.");
  const response = await fetch(new URL(path, base), { headers: process.env.REST_API_TOKEN ? { Authorization: `Bearer ${process.env.REST_API_TOKEN}` } : undefined, next: { revalidate: 300 } });
  if (!response.ok) throw new Error(`Catalogue provider returned ${response.status}.`);
  return response.json() as Promise<T>;
}
export async function getProducts(): Promise<Product[]> {
  const raw = source === "json" ? products : source === "rest" ? await external<unknown>("/products") : (() => { throw new Error("Supabase adapter setup required."); })();
  return ProductListSchema.parse(raw);
}
export async function getProduct(slug: string): Promise<Product | undefined> { return (await getProducts()).find((p) => p.slug === slug); }
export async function getCategories() {
  const raw = source === "json" ? categories : source === "rest" ? await external<unknown>("/categories") : (() => { throw new Error("Supabase adapter setup required."); })();
  return CategoryListSchema.parse(raw);
}
export async function getMaterials() {
  const raw = source === "json" ? materials : source === "rest" ? await external<unknown>("/materials") : (() => { throw new Error("Supabase adapter setup required."); })();
  return MaterialListSchema.parse(raw);
}
