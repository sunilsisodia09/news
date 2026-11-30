import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
export async function GET() { try { await connectDB(); const items = await (News as any).find({ status: "published", isBreaking: true }).sort({ publishedAt: -1 }).limit(10).select("title slug publishedAt").lean(); return NextResponse.json({ breaking: items }); } catch { return NextResponse.json({ breaking: [] }, { status: 200 }); } }

