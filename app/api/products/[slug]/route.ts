import { NextResponse } from "next/server";
import { getProduct } from "@/lib/data";
export const revalidate = 300;
export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) { try { const { slug } = await context.params; const product = await getProduct(slug); return product ? NextResponse.json(product) : NextResponse.json({ error: "Product not found" }, { status: 404 }); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Catalogue unavailable" }, { status: 503 }); } }
