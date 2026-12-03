import Fuse from "fuse.js";
import { NextResponse } from "next/server";
import { getProducts } from "@/lib/data";
export const revalidate = 300;
export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams; const query = params.get("q")?.trim() ?? "";
    const all = await getProducts();
    const filters = ["material","color","style","size","room"] as const;
    const subcategories=params.getAll("subcategory").map((value)=>value.toLowerCase());
    const scoped=subcategories.length?all.filter((p)=>subcategories.includes(p.subcategory.toLowerCase())):all;
    const filtered = scoped.filter((p) => filters.every((key) => { const values=params.getAll(key).map((value)=>value.toLowerCase()); return values.length===0||values.some((value)=>p[key].some((v)=>v.toLowerCase()===value)); }));
    if (!query) return NextResponse.json(filtered);
    const fuse = new Fuse(filtered, { keys: ["name","description","category","subcategory","material","color","style","room"], threshold: 0.4, ignoreLocation: true });
    return NextResponse.json(fuse.search(query).map((item) => item.item));
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Search unavailable" }, { status: 503 }); }
}
