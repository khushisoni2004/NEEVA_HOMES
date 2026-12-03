import { NextResponse } from "next/server";
import { getMaterials } from "@/lib/data";
export const revalidate = 300;
export async function GET() { try { return NextResponse.json(await getMaterials()); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Materials unavailable" }, { status: 503 }); } }
