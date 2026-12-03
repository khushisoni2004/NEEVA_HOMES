import { NextResponse } from "next/server";
import { getCategories } from "@/lib/data";
export const revalidate = 300;
export async function GET() { try { return NextResponse.json((await getCategories()).filter((c) => c.visible).sort((a,b) => a.order-b.order)); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Categories unavailable" }, { status: 503 }); } }
