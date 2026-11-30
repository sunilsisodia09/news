
import { NextResponse } from "next/server";
import { z } from "zod";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES } from "@/lib/categories";
import News from "@/models/News";

const schema = z.object({
  title: z.string().trim().min(5).max(180),
  summary: z.string().trim().min(10).max(350),
  content: z.string().trim().min(20),
  category: z.string(),
  coverImage: z.string().url().or(z.literal("")),
  coverImagePublicId: z.string().max(300).optional(),
  videoUrl: z.string().url().or(z.literal("")),
  author: z.string().trim().max(100).default("à¤¨à¥à¤¯à¥‚à¤œà¤¼ à¤¡à¥‡à¤¸à¥à¤•"),
  status: z.enum(["draft", "published"]),
  isBreaking: z.boolean().default(false),
});

// Short English slug from the news title.
// Hindi titles get a readable fallback slug.
function createShortSlug(title: string) {
  const words = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return `news-${Date.now().toString(36)}`;
  }

  return words.slice(0, 5).join("-");
}

async function getUniqueSlug(title: string, excludeId?: string) {
  const baseSlug = createShortSlug(title);
  let slug = baseSlug;
  let suffix = 2;

  while (
    await News.exists({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    })
  ) {
    slug = `${baseSlug}-${suffix++}`;
  }

  return slug;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "à¤—à¤²à¤¤ à¤†à¤ˆà¤¡à¥€" }, { status: 400 });
    }

    const body = schema.parse(await request.json());

    if (!CATEGORIES.some((c) => c.slug === body.category)) {
      return NextResponse.json({ error: "à¤—à¤²à¤¤ à¤¶à¥à¤°à¥‡à¤£à¥€" }, { status: 400 });
    }

    await connectDB();

    const old = await (News as any).findById(id);

    if (!old) {
      return NextResponse.json(
        { error: "à¤–à¤¬à¤° à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€" },
        { status: 404 }
      );
    }

    let slug = old.slug;

    if (body.title !== old.title) {
      slug = await getUniqueSlug(body.title, id);
    }

    const publishedAt =
      body.status === "published"
        ? old.publishedAt || new Date()
        : null;

    Object.assign(old, body, { slug, publishedAt });

    await old.save();

    return NextResponse.json({ news: old });
  } catch (e: any) {
    if (e?.name === "ZodError") {
      return NextResponse.json(
        { error: "à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¸à¤­à¥€ à¤†à¤µà¤¶à¥à¤¯à¤• à¤«à¤¼à¥€à¤²à¥à¤¡ à¤œà¤¾à¤à¤šà¥‡à¤‚à¥¤" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error:
          e?.message === "UNAUTHORIZED"
            ? "à¤²à¥‰à¤—à¤¿à¤¨ à¤†à¤µà¤¶à¥à¤¯à¤• à¤¹à¥ˆ"
            : "à¤–à¤¬à¤° à¤…à¤ªà¤¡à¥‡à¤Ÿ à¤¨à¤¹à¥€à¤‚ à¤¹à¥à¤ˆ",
      },
      { status: e?.message === "UNAUTHORIZED" ? 401 : 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "à¤—à¤²à¤¤ à¤†à¤ˆà¤¡à¥€" }, { status: 400 });
    }

    await connectDB();

    const item = await (News as any).findByIdAndDelete(id);

    if (!item) {
      return NextResponse.json(
        { error: "à¤–à¤¬à¤° à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€" },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      {
        error:
          e?.message === "UNAUTHORIZED"
            ? "à¤²à¥‰à¤—à¤¿à¤¨ à¤†à¤µà¤¶à¥à¤¯à¤• à¤¹à¥ˆ"
            : "à¤–à¤¬à¤° à¤¡à¤¿à¤²à¥€à¤Ÿ à¤¨à¤¹à¥€à¤‚ à¤¹à¥à¤ˆ",
      },
      { status: e?.message === "UNAUTHORIZED" ? 401 : 500 }
    );
  }
}

