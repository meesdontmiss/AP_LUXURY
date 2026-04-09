"use client";

import { useRef, useEffect, useState } from "react";

type VideoBackgroundProps = {
  src: string;
  overlay?: string;
  className?: string;
  children?: React.ReactNode;
  poster?: string;
};

export function VideoBackground({
  src,
  overlay = "rgba(23, 20, 17, 0.55)",
  className = "",
  children,
  poster,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => setIsLoaded(true);
    video.addEventListener("canplay", handleCanPlay);

    // Attempt to play (may be blocked by autoplay policy)
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.8s] ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 transition-opacity duration-[1.8s]"
        style={{ background: overlay }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
