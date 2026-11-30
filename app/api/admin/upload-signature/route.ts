import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
export async function POST() { try { await requireAdmin(); const timestamp = Math.round(Date.now() / 1000); const params = { timestamp, folder: "hindi-news" }; const signature = cloudinary.utils.api_sign_request(params, process.env.CLOUDINARY_API_SECRET!); return NextResponse.json({ timestamp, signature, folder: "hindi-news", cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY }); } catch (e: any) { return NextResponse.json({ error: e?.message === "UNAUTHORIZED" ? "लॉगिन आवश्यक है" : "Upload सेटिंग उपलब्ध नहीं है" }, { status: e?.message === "UNAUTHORIZED" ? 401 : 500 }); } }
