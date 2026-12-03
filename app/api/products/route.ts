import { NextResponse } from "next/server";
import { getProducts } from "@/lib/data";
export const revalidate = 300;
export async function GET() { try { return NextResponse.json(await getProducts()); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Catalogue unavailable" }, { status: 503 }); } }
