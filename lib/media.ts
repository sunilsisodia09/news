/** URL helpers for YouTube embeds, public image URLs, and direct video files. */
function normalizeUrl(value: unknown): URL | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const raw = value.trim();
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
}

export function getYouTubeId(value: unknown): string {
  const url = normalizeUrl(value);
  if (!url) return "";

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  let id = "";

  if (host === "youtu.be") {
    id = url.pathname.split("/").filter(Boolean)[0] || "";
  } else if (
    ["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)
  ) {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v") || "";
    } else {
      id = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/)?.[1] || "";
    }
  }

  return /^[\w-]{11}$/.test(id) ? id : "";
}

export function getYouTubeEmbed(value: unknown, autoplay = false): string {
  const id = getYouTubeId(value);
  if (!id) return "";

  const params = new URLSearchParams({
    playsinline: "1",
    rel: "0",
    controls: "1",
    enablejsapi: "1",
  });
  if (autoplay) {
    // Browsers block audible autoplay; muted autoplay is the reliable option.
    params.set("autoplay", "1");
    params.set("mute", "1");
  }

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function getYouTubeThumbnail(value: unknown): string {
  const id = getYouTubeId(value);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
}

export function isDirectVideo(value: unknown): boolean {
  const url = normalizeUrl(value);
  if (!url || !["http:", "https:"].includes(url.protocol)) return false;
  // HLS (.m3u8) is intentionally excluded because it needs an HLS-capable player
  // on many browsers. Cloudinary video delivery URLs are supported.
  return /\.(mp4|webm|ogg|m4v|mov)$/i.test(url.pathname) || /\/video\/upload\//i.test(url.pathname);
}

export function firstUrl(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (value && typeof value === "object" && "url" in value && typeof (value as { url?: unknown }).url === "string") {
      return (value as { url: string }).url.trim();
    }
    if (value && typeof value === "object" && "secure_url" in value && typeof (value as { secure_url?: unknown }).secure_url === "string") {
      return (value as { secure_url: string }).secure_url.trim();
    }
  }
  return "";
}
