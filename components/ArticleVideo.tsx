"use client";

import { useEffect, useRef, useState } from "react";

export default function ArticleVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [soundMessage, setSoundMessage] = useState("ऑडियो चालू करें");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Browsers generally block autoplay with sound. Try sound first, then
    // automatically start muted if the browser blocks it.
    video.muted = false;
    video.play().then(() => {
      setMuted(false);
      setSoundMessage("आवाज़ बंद करें");
    }).catch(() => {
      video.muted = true;
      setMuted(true);
      setSoundMessage("आवाज़ चालू करें");
      void video.play().catch(() => undefined);
    });
  }, [src]);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      video.muted = false;
      setMuted(false);
      setSoundMessage("आवाज़ बंद करें");
      try { await video.play(); } catch {
        video.muted = true;
        setMuted(true);
        setSoundMessage("आवाज़ चालू करने के लिए फिर टैप करें");
      }
    } else {
      video.muted = true;
      setMuted(true);
      setSoundMessage("आवाज़ चालू करें");
    }
  }

  return (
    <div className="article-video-wrap">
      <video ref={videoRef} className="article-video" src={src} controls autoPlay muted={muted} playsInline preload="auto">
        आपका ब्राउज़र वीडियो सपोर्ट नहीं करता।
      </video>
      <button type="button" className="video-sound-toggle" onClick={toggleSound} aria-pressed={!muted}>
        <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span> {soundMessage}
      </button>
      <p className="video-autoplay-note">यदि वीडियो की आवाज़ अपने आप शुरू न हो, तो ऊपर “आवाज़ चालू करें” दबाएँ।</p>
    </div>
  );
}
