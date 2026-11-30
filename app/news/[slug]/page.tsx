import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
import { categoryLabel } from "@/lib/categories";
import { formatDate } from "@/lib/utils";
import NewsMedia from "@/components/NewsMedia";
import { firstUrl, getYouTubeId, isDirectVideo } from "@/lib/media";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

function slugifyForLookup(input: string) {
  return input.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u0900-\u097f]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

async function findPublishedNews(rawSlug: string) {
  await connectDB();
  let decodedSlug = rawSlug;
  try { decodedSlug = decodeURIComponent(rawSlug); } catch { /* keep original */ }

  // New compact article URLs use /news/n-<MongoDB ObjectId>.
  // Keep legacy title-based URLs working for old shared links.
  const compactId = decodedSlug.startsWith("n-")
    ? decodedSlug.slice(2)
    : "";

  if (compactId && mongoose.isValidObjectId(compactId)) {
    const byId = await (News as any).findOne({
      _id: compactId,
      status: "published",
    }).lean();

    if (byId) return byId as any;
  }

  const variants = Array.from(new Set([rawSlug, decodedSlug, encodeURIComponent(decodedSlug)]));
  const exact = await (News as any).findOne({ status: "published", slug: { $in: variants } }).lean();
  if (exact) return exact as any;

  // Older records may have a title-derived URL but a different/legacy stored slug.
  // Compare normalized title slugs only after the indexed exact lookup misses.
  const published = await (News as any).find({ status: "published" })
    .select("title slug summary content category coverImage videoUrl author publishedAt createdAt")
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(500)
    .lean();
  const matched = published.find((item: any) =>
    slugifyForLookup(String(item.slug || "")) === slugifyForLookup(decodedSlug) ||
    slugifyForLookup(String(item.title || "")) === slugifyForLookup(decodedSlug)
  );
  return matched || null;
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const { slug } = await params;
    const news = await findPublishedNews(slug);
    if (news) return { title: news.title, description: news.summary };
  } catch (error) {
    console.error("Article metadata error:", error);
  }
  return { title: "à¤–à¤¬à¤° à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€" };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  let news: any = null;
  try {
    news = await findPublishedNews(slug);
  } catch (error) {
    console.error("Article loading error:", error);
    throw error;
  }
  if (!news) notFound();

  const coverUrl = firstUrl(news.coverImage);
  const videoUrl = firstUrl(news.videoUrl, news.video, news.mediaUrl) || ((getYouTubeId(coverUrl) || isDirectVideo(coverUrl)) ? coverUrl : "");
  const coverIsVideo = Boolean(videoUrl && (getYouTubeId(videoUrl) || isDirectVideo(videoUrl)));

  return (
    <div className="container page-wrap article-page-wrap">
      <article className="article-shell">
        <span className="category-pill">{categoryLabel(news.category)}</span>
        <h1 className="article-title">{news.title}</h1>
        {news.summary && <p className="article-summary">{news.summary}</p>}
        <div className="meta article-byline">
          <span>à¤°à¤¿à¤ªà¥‹à¤°à¥à¤Ÿ: {news.author || "à¤¨à¥à¤¯à¥‚à¤œà¤¼ à¤¡à¥‡à¤¸à¥à¤•"}</span>
          <span>{formatDate(news.publishedAt || news.createdAt)}</span>
        </div>
        {coverUrl && !coverIsVideo && <img className="article-cover" src={coverUrl} alt={news.title} />}
        {coverIsVideo && <NewsMedia src={videoUrl} title={news.title} poster={coverIsVideo && videoUrl === coverUrl ? "" : coverUrl} className="article-video" autoplay />}
        <div className="article-content">{news.content}</div>
        <div className="article-back-row"><a href="/">â† à¤¸à¤­à¥€ à¤–à¤¬à¤°à¥‹à¤‚ à¤ªà¤° à¤µà¤¾à¤ªà¤¸ à¤œà¤¾à¤à¤</a></div>
      </article>
    </div>
  );
}


