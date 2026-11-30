import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) { try { const { slug } = await params; await connectDB(); const item = await News.findOne({ slug, status: "published" }).lean(); if (!item) return NextResponse.json({ error: "खबर नहीं मिली" }, { status: 404 }); return NextResponse.json({ news: item }); } catch { return NextResponse.json({ error: "सर्वर त्रुटि" }, { status: 500 }); } }
