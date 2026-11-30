import Link from "next/link";
import { categoryLabel } from "@/lib/categories";
import { formatDate } from "@/lib/utils";
import {
  firstUrl,
  getYouTubeThumbnail,
  isDirectVideo,
  getYouTubeId,
} from "@/lib/media";
import NewsMedia from "@/components/NewsMedia";

type NewsItem = {
  _id?: string | { toString(): string };
  id?: string;
  title: string;
  slug: string;
  summary?: string;
  category: string;
  coverImage?: string;
  videoUrl?: string;
  video?: string;
  mediaUrl?: string;
  videoThumbnail?: string;
  thumbnailUrl?: string;
  thumbnail?: string;
  imageUrl?: string;
  image?: string;
  publishedAt?: string | Date;
  createdAt?: string | Date;
};

export default function NewsCard({ news }: { news: NewsItem }) {
  const newsId = news.id || (news._id ? String(news._id) : "");
  const articleUrl = newsId
    ? `/news/n-${newsId}`
    : `/news/${encodeURIComponent(news.slug)}`;

  const cover = firstUrl(news.coverImage, news.image, news.imageUrl);
  const suppliedVideo = firstUrl(news.videoUrl, news.video, news.mediaUrl);
  const videoUrl =
    suppliedVideo ||
    ((isDirectVideo(cover) || getYouTubeId(cover)) ? cover : "");
  const youtube = Boolean(getYouTubeId(videoUrl));
  const isVideo = Boolean(videoUrl && (youtube || isDirectVideo(videoUrl)));
  const thumbnail = firstUrl(
    news.videoThumbnail,
    news.thumbnailUrl,
    news.thumbnail,
    news.imageUrl,
    (!isDirectVideo(cover) && !getYouTubeId(cover)) ? cover : "",
    getYouTubeThumbnail(videoUrl)
  );

  return (
    <article className="news-card">
      <div className="news-card-media">
        {isVideo ? (
          <NewsMedia
            src={videoUrl}
            title={news.title}
            poster={thumbnail}
            className="news-card-video"
            autoplay
          />
        ) : (
          <Link
            href={articleUrl}
            className="news-card-image-link"
            aria-label={news.title}
          >
            {thumbnail ? (
              <img src={thumbnail} alt={news.title} loading="lazy" />
            ) : (
              <div className="card-placeholder">AP TODAY NEWS 24</div>
            )}
          </Link>
        )}
      </div>

      <div className="card-body">
        <span className="category-pill">{categoryLabel(news.category)}</span>
        <h3>
          <Link href={articleUrl}>{news.title}</Link>
        </h3>
        {news.summary && <p>{news.summary}</p>}
        <div className="meta">
          {formatDate(news.publishedAt || news.createdAt || new Date())}
        </div>
      </div>
    </article>
  );
}
