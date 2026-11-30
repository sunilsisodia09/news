"use client";

import { useEffect, useRef, useState } from "react";
import { getYouTubeEmbed, getYouTubeId } from "@/lib/media";

type Props = {
  src: string;
  title: string;
  poster?: string;
  className?: string;
  autoplay?: boolean;
  controls?: boolean;
};

export default function NewsMedia({
  src,
  title,
  poster,
  className = "",
  autoplay = true,
  controls = true,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const youtubeId = getYouTubeId(src);
  const embed = youtubeId ? getYouTubeEmbed(src, autoplay) : "";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoplay) return;
    video.muted = true;
    setMuted(true);
    void video.play().catch(() => {
      // Autoplay can be blocked by the browser; native controls remain available.
    });
  }, [src, autoplay]);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      try {
        await video.play();
      } catch {
        video.muted = true;
        setMuted(true);
      }
    }
  }

  if (embed) {
    return (
      <iframe
        className={`${className} news-media-iframe`}
        src={embed}
        title={title}
        loading="eager"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <div className="news-media-video-wrap">
      <video
        ref={videoRef}
        className={className}
        src={src}
        poster={poster || undefined}
        controls={controls}
        autoPlay={autoplay}
        muted={muted}
        playsInline
        preload="metadata"
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      >
        आपका ब्राउज़र वीडियो चलाने में असमर्थ है।
      </video>
      {controls && (
        <button
          type="button"
          className="video-sound-toggle"
          onClick={toggleSound}
          aria-pressed={!muted}
        >
          {muted ? "🔇 आवाज़ चालू करें" : "🔊 आवाज़ बंद करें"}
        </button>
      )}
    </div>
  );
}
