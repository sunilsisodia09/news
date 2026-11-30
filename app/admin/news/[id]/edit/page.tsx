
import { redirect, notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import News from "@/models/News";
import NewsForm from "@/components/admin/NewsForm";

export const dynamic = "force-dynamic";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Check admin session
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin");
  }

  // Connect database
  await connectDB();

  // Fetch news by ID
  // Cast model to avoid Mongoose union type error
  const item = await (News as any).findById(
    (await params).id
  ).lean();

  if (!item) {
    notFound();
  }

  // Prepare initial form data
  const initial = {
    id: item._id.toString(),
    title: item.title || "",
    summary: item.summary || "",
    content: item.content || "",
    category: item.category || "",
    coverImage: item.coverImage || "",
    coverImagePublicId: item.coverImagePublicId || "",
    videoUrl: item.videoUrl || "",
    author: item.author || "न्यूज़ डेस्क",
    status: item.status || "draft",
    isBreaking: Boolean(item.isBreaking),
  };

  return (
    <div className="admin-page">
      <div className="admin-wrap">
        <div className="admin-top">
          <h1 className="admin-title">खबर एडिट करें</h1>
        </div>

        <NewsForm initial={initial} />
      </div>
    </div>
  );
}
