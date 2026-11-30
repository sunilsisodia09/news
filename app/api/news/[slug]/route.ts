import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) { try { const { slug } = await params; await connectDB(); const item = await (News as any).findOne({ slug, status: "published" }).lean(); if (!item) return NextResponse.json({ error: "à¤–à¤¬à¤° à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€" }, { status: 404 }); return NextResponse.json({ news: item }); } catch { return NextResponse.json({ error: "à¤¸à¤°à¥à¤µà¤° à¤¤à¥à¤°à¥à¤Ÿà¤¿" }, { status: 500 }); } }

