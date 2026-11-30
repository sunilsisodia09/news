import Link from "next/link";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
import NewsCard from "@/components/NewsCard";
import { categoryLabel } from "@/lib/categories";
import { firstUrl } from "@/lib/media";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "à¤‰à¤¤à¥à¤¤à¤°à¤¾à¤–à¤‚à¤¡ à¤”à¤° à¤¦à¥‡à¤¶ à¤•à¥€ à¤¤à¤¾à¤œà¤¼à¤¾ à¤–à¤¬à¤°à¥‡à¤‚",
  description:
    "AP Today News 24 à¤ªà¤° à¤ªà¤¢à¤¼à¥‡à¤‚ à¤‰à¤¤à¥à¤¤à¤°à¤¾à¤–à¤‚à¤¡, à¤¦à¥‡à¤¹à¤°à¤¾à¤¦à¥‚à¤¨ à¤”à¤° à¤¦à¥‡à¤¶-à¤¦à¥à¤¨à¤¿à¤¯à¤¾ à¤•à¥€ à¤¸à¤­à¥€ à¤¤à¤¾à¤œà¤¼à¤¾ à¤¹à¤¿à¤‚à¤¦à¥€ à¤–à¤¬à¤°à¥‡à¤‚à¥¤",
};

export default async function HomePage() {
  let news: any[] = [];

  try {
    await connectDB();
    news = (await (News as any).find({ status: "published" })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean()) as any[];
  } catch (error) {
    console.error("Homepage news loading error:", error);
  }

  const featured = news[0];
  const latestNews = news.slice(1);
  const featuredImage = featured
    ? firstUrl(featured.coverImage, featured.image, featured.imageUrl)
    : "";

  return (
    <div className="container page-wrap">
      {featured && (
        <section className="section">
          <h1 className="section-heading">à¤†à¤œ à¤•à¥€ à¤¬à¤¡à¤¼à¥€ à¤–à¤¬à¤°</h1>
          <article className="hero-story">
            <Link
              href={`/news/n-${String(featured._id)}`}
              aria-label={featured.title}
            >
              {featuredImage ? (
                <img
                  className="hero-image"
                  src={featuredImage}
                  alt={featured.title}
                  fetchPriority="high"
                />
              ) : (
                <div className="hero-image card-placeholder">
                  AP TODAY NEWS 24
                </div>
              )}
              <div className="hero-overlay">
                <span className="category-pill">
                  {categoryLabel(featured.category)}
                </span>
                <h2 className="hero-title">{featured.title}</h2>
                {featured.summary && <p>{featured.summary}</p>}
                <span className="meta">
                  {formatDate(featured.publishedAt || featured.createdAt)}
                </span>
              </div>
            </Link>
          </article>
        </section>
      )}

      <section className="section" aria-labelledby="latest-news-heading">
        <h2 id="latest-news-heading" className="section-heading">
          {featured ? "à¤¸à¤­à¥€ à¤¤à¤¾à¤œà¤¼à¤¾ à¤–à¤¬à¤°à¥‡à¤‚" : "à¤¤à¤¾à¤œà¤¼à¤¾ à¤–à¤¬à¤°à¥‡à¤‚"}
        </h2>

        {news.length === 0 ? (
          <div className="empty-state">
            à¤…à¤­à¥€ à¤•à¥‹à¤ˆ à¤–à¤¬à¤° à¤ªà¥à¤°à¤•à¤¾à¤¶à¤¿à¤¤ à¤¨à¤¹à¥€à¤‚ à¤¹à¥à¤ˆ à¤¹à¥ˆà¥¤ à¤¨à¤ˆ à¤–à¤¬à¤°à¥‡à¤‚ à¤ªà¥à¤°à¤•à¤¾à¤¶à¤¿à¤¤ à¤¹à¥‹à¤¤à¥‡ à¤¹à¥€ à¤¯à¤¹à¤¾à¤
            à¤¦à¤¿à¤–à¤¾à¤ˆ à¤¦à¥‡à¤‚à¤—à¥€à¥¤
          </div>
        ) : latestNews.length === 0 ? (
          <div className="news-grid">
            <NewsCard news={featured} />
          </div>
        ) : (
          <div className="news-grid">
            {latestNews.map((item) => (
              <NewsCard key={String(item._id)} news={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


