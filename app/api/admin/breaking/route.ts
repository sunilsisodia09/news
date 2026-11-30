import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import News from "@/models/News";
const schema = z.object({ id: z.string(), isBreaking: z.boolean() });
export async function PATCH(request: Request) { try { await requireAdmin(); const { id, isBreaking } = schema.parse(await request.json()); await connectDB(); const item = await News.findByIdAndUpdate(id, { isBreaking }, { new: true }); if (!item) return NextResponse.json({ error: "खबर नहीं मिली" }, { status: 404 }); return NextResponse.json({ ok: true }); } catch (e: any) { return NextResponse.json({ error: e?.message === "UNAUTHORIZED" ? "लॉगिन आवश्यक है" : "अपडेट नहीं हुआ" }, { status: e?.message === "UNAUTHORIZED" ? 401 : 400 }); } }
