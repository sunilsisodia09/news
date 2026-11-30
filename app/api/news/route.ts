
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import News from "@/models/News";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    const items = await (News as any)
      .find({ status: "published" })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({
      news: items,
    });
  } catch (error) {
    console.error("Public news API error:", error);

    return NextResponse.json(
      { error: "खबरें लोड नहीं हो सकीं" },
      { status: 500 }
    );
  }
}
