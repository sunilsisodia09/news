import Link from "next/link";
import { connectDB } from "@/lib/db";
import News from "@/models/News";

type BreakingItem = {
  id: string;
  title: string;
};

export default async function BreakingTicker() {
  let items: BreakingItem[] = [];

  try {
    await connectDB();

    const newsItems = await (News as any).find({
      status: "published",
      isBreaking: true,
    })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(8)
      .select("_id title")
      .lean()
      .exec();

    items = newsItems
      .map((item) => ({
        id: String(item._id),
        title: String(item.title ?? ""),
      }))
      .filter((item) => item.title && item.id);
  } catch (error) {
    console.error("Breaking ticker error:", error);
  }

  if (!items.length) return null;

  return (
    <div className="breaking-bar" aria-label="à¤¬à¥à¤°à¥‡à¤•à¤¿à¤‚à¤— à¤¨à¥à¤¯à¥‚à¤œà¤¼">
      <span className="breaking-label">
        <span className="breaking-live-dot" />
        à¤¬à¥à¤°à¥‡à¤•à¤¿à¤‚à¤— à¤¨à¥à¤¯à¥‚à¤œà¤¼
      </span>

      <div className="breaking-window">
        <div className="breaking-track">
          {[0, 1].map((copy) => (
            <div
              className="breaking-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {items.map((item, index) => (
                <span className="breaking-item" key={`${copy}-${item.id}`}>
                  {index > 0 && (
                    <span className="breaking-separator">âœ¦</span>
                  )}
                  <Link href={`/news/n-${item.id}`}>{item.title}</Link>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

