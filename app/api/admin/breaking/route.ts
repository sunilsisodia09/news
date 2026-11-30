
import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import News from "@/models/News";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  id: z.string().min(1),
  isBreaking: z.boolean(),
});

export async function PATCH(request: Request) {
  try {
    await requireAdmin();

    const body = await request.json();
    const { id, isBreaking } = schema.parse(body);

    await connectDB();

    const item = await (News as any).findByIdAndUpdate(
      id,
      { $set: { isBreaking } },
      { new: true, runValidators: true }
    );

    if (!item) {
      return NextResponse.json(
        { error: "खबर नहीं मिली" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Breaking news status updated successfully",
    });
  } catch (error: any) {
    const unauthorized = error?.message === "UNAUTHORIZED";

    return NextResponse.json(
      {
        error: unauthorized
          ? "लॉगिन आवश्यक है"
          : "अपडेट नहीं हुआ",
      },
      {
        status: unauthorized ? 401 : 400,
      }
    );
  }
}
